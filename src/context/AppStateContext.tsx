import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  CH1_DERIVATIONS,
  CH1_EVALUATION,
  CH1_EXAMPLES,
  CH1_FLASHCARDS,
  CH1_FORMULAS,
  CH1_LESSONS,
  CH1_MEMORY,
  CH1_QUESTIONS,
  CH1_SCENES,
  CH1_UNITS,
} from '../data/chapters/ch1';
import {
  CH2_DERIVATIONS,
  CH2_EVALUATION,
  CH2_EXAMPLES,
  CH2_FLASHCARDS,
  CH2_FORMULAS,
  CH2_LESSONS,
  CH2_MEMORY,
  CH2_QUESTIONS,
  CH2_SCENES,
  CH2_UNITS,
} from '../data/chapters/ch2';
import { CURRICULUM_CHAPTERS, CURRICULUM_SECTIONS } from '../data/curriculum';
import { computeNextRevisionItem } from '../engine/revision/spaced';
import { buildSearchIndex, type SearchDocument } from '../engine/search/searchIndex';
import {
  clearImportedPdf,
  createEmptyState,
  loadImportedPdf,
  loadUserState,
  loadUserStateSync,
  saveImportedPdf,
  saveUserState,
} from '../engine/storage/db';
import type {
  AppSettings,
  BookmarkRecord,
  LessonProgress,
  UserStateBackup,
} from '../types/progress';
import type Fuse from 'fuse.js';

interface ImportedPdfInfo {
  name: string;
  size: number;
  numPages: number;
  importedAt: string;
  buffer: ArrayBuffer;
}

interface AppStateContextValue {
  loaded: boolean;
  userState: UserStateBackup;
  importedPdf: ImportedPdfInfo | null;
  searchIndex: Fuse<SearchDocument>;
  updateLessonPosition: (
    lessonId: string,
    stepIndex: number,
    activeTab: LessonProgress['activeTab'],
    totalSteps: number,
  ) => void;
  recordQuizAttempt: (params: {
    questionId: string;
    lessonId: string;
    sectionNumber: string;
    lessonTitle: string;
    selectedIndex: number;
    isCorrect: boolean;
    misconceptionId?: string;
  }) => void;
  toggleBookmark: (params: {
    lessonId: string;
    stepId: string;
    sectionNumber: string;
    title: string;
  }) => void;
  saveAnnotation: (params: {
    lessonId: string;
    stepId: string;
    sectionNumber: string;
    text: string;
  }) => void;
  markRevisionReviewed: (lessonId: string, sectionNumber: string, title: string, hadError?: boolean) => void;
  setLessonEntryMode: (lessonId: string, mode: 'scratch' | 'normal') => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
  importPdfFile: (file: File, numPages: number, buffer: ArrayBuffer) => Promise<void>;
  removeImportedPdf: () => Promise<void>;
  replaceStateFromBackup: (backup: UserStateBackup) => void;
  resetAllProgress: () => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loaded, setLoaded] = useState(false);
  const [userState, setUserState] = useState<UserStateBackup>(() => loadUserStateSync());
  const [importedPdf, setImportedPdf] = useState<ImportedPdfInfo | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([loadUserState(), loadImportedPdf()]).then(([state, pdf]) => {
      if (!active) return;
      setUserState(state);
      setImportedPdf(pdf);
      setLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    document.documentElement.setAttribute(
      'data-reduced-motion',
      userState.settings.reducedMotion ? 'true' : 'false',
    );
    void saveUserState(userState);
  }, [userState, loaded]);

  const searchIndex = useMemo(
    () =>
      buildSearchIndex({
        sections: CURRICULUM_SECTIONS,
        lessons: CH1_LESSONS,
        formulas: CH1_FORMULAS,
        units: CH1_UNITS,
        questions: CH1_QUESTIONS,
      }),
    [],
  );

  const updateLessonPosition = useCallback(
    (
      lessonId: string,
      stepIndex: number,
      activeTab: LessonProgress['activeTab'],
      totalSteps: number,
    ) => {
      setUserState((prev) => {
        const now = new Date().toISOString();
        const existing = prev.lessonProgress[lessonId];
        const visitedSet = new Set(existing?.visitedStepIndices ?? []);
        visitedSet.add(stepIndex);
        const visitedStepIndices = Array.from(visitedSet).sort((a, b) => a - b);
        const reachedEnd = totalSteps > 0 && stepIndex >= totalSteps - 1;
        const consumed = Boolean(existing?.consumed || reachedEnd);

        const lesson = CH1_LESSONS.find((l) => l.id === lessonId);
        let nextRevisionQueue = prev.revisionQueue;
        if (consumed && !existing?.consumed && lesson) {
          nextRevisionQueue = {
            ...prev.revisionQueue,
            [lessonId]: computeNextRevisionItem(prev.revisionQueue[lessonId], {
              lessonId,
              sectionNumber: lesson.sectionNumber,
              title: lesson.title,
              hadError: false,
            }),
          };
        }

        return {
          ...prev,
          lessonProgress: {
            ...prev.lessonProgress,
            [lessonId]: {
              lessonId,
              lastStepIndex: stepIndex,
              visitedStepIndices,
              activeTab,
              consumed,
              completedAt: existing?.completedAt ?? (consumed ? now : undefined),
              lastVisitedAt: now,
            },
          },
          revisionQueue: nextRevisionQueue,
        };
      });
    },
    [],
  );

  const recordQuizAttempt = useCallback(
    (params: {
      questionId: string;
      lessonId: string;
      sectionNumber: string;
      lessonTitle: string;
      selectedIndex: number;
      isCorrect: boolean;
      misconceptionId?: string;
    }) => {
      setUserState((prev) => {
        const now = new Date().toISOString();
        const existing = prev.quizAttempts[params.questionId];
        const selectedIndices = existing
          ? [...existing.selectedIndices, params.selectedIndex]
          : [params.selectedIndex];
        const tags = new Set(existing?.misconceptionTags ?? []);
        if (!params.isCorrect && params.misconceptionId) {
          tags.add(params.misconceptionId);
        }

        const nextMisconceptions = { ...prev.misconceptions };
        if (!params.isCorrect && params.misconceptionId) {
          const prevMisc = nextMisconceptions[params.misconceptionId];
          const lessonIds = new Set(prevMisc?.lessonIds ?? []);
          lessonIds.add(params.lessonId);
          nextMisconceptions[params.misconceptionId] = {
            tag: params.misconceptionId,
            count: (prevMisc?.count ?? 0) + 1,
            lastSeenAt: now,
            lessonIds: Array.from(lessonIds),
          };
        }

        const nextRevision =
          !params.isCorrect
            ? {
                ...prev.revisionQueue,
                [params.lessonId]: computeNextRevisionItem(prev.revisionQueue[params.lessonId], {
                  lessonId: params.lessonId,
                  sectionNumber: params.sectionNumber,
                  title: params.lessonTitle,
                  hadError: true,
                }),
              }
            : prev.revisionQueue;

        return {
          ...prev,
          quizAttempts: {
            ...prev.quizAttempts,
            [params.questionId]: {
              questionId: params.questionId,
              lessonId: params.lessonId,
              attempts: (existing?.attempts ?? 0) + 1,
              solvedCorrectly: Boolean(existing?.solvedCorrectly || params.isCorrect),
              selectedIndices,
              misconceptionTags: Array.from(tags),
              lastAttemptAt: now,
            },
          },
          misconceptions: nextMisconceptions,
          revisionQueue: nextRevision,
        };
      });
    },
    [],
  );

  const toggleBookmark = useCallback(
    (params: { lessonId: string; stepId: string; sectionNumber: string; title: string }) => {
      setUserState((prev) => {
        const id = `${params.lessonId}::${params.stepId}`;
        const nextBookmarks = { ...prev.bookmarks };
        if (nextBookmarks[id]) {
          delete nextBookmarks[id];
        } else {
          const record: BookmarkRecord = {
            id,
            lessonId: params.lessonId,
            stepId: params.stepId,
            sectionNumber: params.sectionNumber,
            title: params.title,
            createdAt: new Date().toISOString(),
          };
          nextBookmarks[id] = record;
        }
        return { ...prev, bookmarks: nextBookmarks };
      });
    },
    [],
  );

  const saveAnnotation = useCallback(
    (params: { lessonId: string; stepId: string; sectionNumber: string; text: string }) => {
      setUserState((prev) => {
        const id = `${params.lessonId}::${params.stepId}`;
        const nextAnnotations = { ...prev.annotations };
        if (!params.text.trim()) {
          delete nextAnnotations[id];
        } else {
          nextAnnotations[id] = {
            id,
            lessonId: params.lessonId,
            stepId: params.stepId,
            sectionNumber: params.sectionNumber,
            text: params.text,
            updatedAt: new Date().toISOString(),
          };
        }
        return { ...prev, annotations: nextAnnotations };
      });
    },
    [],
  );

  const markRevisionReviewed = useCallback(
    (lessonId: string, sectionNumber: string, title: string, hadError = false) => {
      setUserState((prev) => ({
        ...prev,
        revisionQueue: {
          ...prev.revisionQueue,
          [lessonId]: computeNextRevisionItem(prev.revisionQueue[lessonId], {
            lessonId,
            sectionNumber,
            title,
            hadError,
          }),
        },
      }));
    },
    [],
  );

  const setLessonEntryMode = useCallback((lessonId: string, mode: 'scratch' | 'normal') => {
    setUserState((prev) => ({
      ...prev,
      entryChoiceByLesson: {
        ...prev.entryChoiceByLesson,
        [lessonId]: mode,
      },
    }));
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setUserState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const importPdfFile = useCallback(async (file: File, numPages: number, buffer: ArrayBuffer) => {
    await saveImportedPdf(file, numPages, buffer);
    const now = new Date().toISOString();
    setImportedPdf({ name: file.name, size: file.size, numPages, importedAt: now, buffer });
    setUserState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        importedPdfName: file.name,
        importedPdfPages: numPages,
        importedPdfAt: now,
      },
    }));
  }, []);

  const removeImportedPdf = useCallback(async () => {
    await clearImportedPdf();
    setImportedPdf(null);
    setUserState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        importedPdfName: undefined,
        importedPdfPages: undefined,
        importedPdfAt: undefined,
      },
    }));
  }, []);

  const replaceStateFromBackup = useCallback((backup: UserStateBackup) => {
    setUserState(backup);
  }, []);

  const resetAllProgress = useCallback(() => {
    setUserState(createEmptyState());
  }, []);

  const value: AppStateContextValue = {
    loaded,
    userState,
    importedPdf,
    searchIndex,
    updateLessonPosition,
    recordQuizAttempt,
    toggleBookmark,
    saveAnnotation,
    markRevisionReviewed,
    setLessonEntryMode,
    updateSettings,
    importPdfFile,
    removeImportedPdf,
    replaceStateFromBackup,
    resetAllProgress,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}

export const CONTENT_CATALOG = {
  chapters: CURRICULUM_CHAPTERS,
  sections: CURRICULUM_SECTIONS,
  lessons: [...CH1_LESSONS, ...CH2_LESSONS],
  scenes: [...CH1_SCENES, ...CH2_SCENES],
  questions: [...CH1_QUESTIONS, ...CH2_QUESTIONS],
  formulas: [...CH1_FORMULAS, ...CH2_FORMULAS],
  units: [...CH1_UNITS, ...CH2_UNITS],
  memory: [...CH1_MEMORY, ...CH2_MEMORY],
  flashcards: [...CH1_FLASHCARDS, ...CH2_FLASHCARDS],
  derivations: [...CH1_DERIVATIONS, ...CH2_DERIVATIONS],
  examples: [...CH1_EXAMPLES, ...CH2_EXAMPLES],
  evaluations: [CH1_EVALUATION, CH2_EVALUATION],
};
