export const PROGRESS_SCHEMA_VERSION = 2;

export interface QuizAttemptRecord {
  questionId: string;
  lessonId: string;
  attempts: number;
  solvedCorrectly: boolean;
  selectedIndices: number[];
  misconceptionTags: string[];
  lastAttemptAt: string;
}

export interface LessonProgress {
  lessonId: string;
  lastStepIndex: number;
  visitedStepIndices: number[];
  activeTab: 'understand' | 'textbook' | 'examination';
  consumed: boolean;
  completedAt?: string;
  lastVisitedAt: string;
}

export interface RevisionScheduleItem {
  lessonId: string;
  sectionNumber: string;
  title: string;
  intervalDays: number;
  repetitionCount: number;
  errorCount: number;
  nextReviewAt: string;
  lastReviewedAt: string;
}

export interface StepAnnotation {
  id: string; // `${lessonId}::${stepId}`
  lessonId: string;
  stepId: string;
  sectionNumber: string;
  text: string;
  updatedAt: string;
}

export interface BookmarkRecord {
  id: string; // `${lessonId}::${stepId}`
  lessonId: string;
  stepId: string;
  sectionNumber: string;
  title: string;
  createdAt: string;
}

export interface MisconceptionRecord {
  tag: string;
  count: number;
  lastSeenAt: string;
  lessonIds: string[];
}

export interface AppSettings {
  reducedMotion: boolean;
  focusModeDefault: boolean;
  pdfPageOffset: number; // default +8 for Vol-1 theory pages (verified against PDF)
  importedPdfName?: string;
  importedPdfPages?: number;
  importedPdfAt?: string;
}

export interface UserStateBackup {
  schemaVersion: number;
  exportedAt: string;
  lessonProgress: Record<string, LessonProgress>;
  quizAttempts: Record<string, QuizAttemptRecord>;
  revisionQueue: Record<string, RevisionScheduleItem>;
  annotations: Record<string, StepAnnotation>;
  bookmarks: Record<string, BookmarkRecord>;
  misconceptions: Record<string, MisconceptionRecord>;
  entryChoiceByLesson: Record<string, 'scratch' | 'normal'>;
  settings: AppSettings;
}
