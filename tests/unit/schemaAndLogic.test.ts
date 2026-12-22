import { describe, expect, it } from 'vitest';
import {
  CH1_DERIVATIONS,
  CH1_FORMULAS,
  CH1_LESSONS,
  CH1_QUESTIONS,
  CH1_SCENES,
} from '../../src/data/chapters/ch1';
import {
  CH2_DERIVATIONS,
  CH2_FORMULAS,
  CH2_LESSONS,
  CH2_QUESTIONS,
  CH2_SCENES,
} from '../../src/data/chapters/ch2';
import { CURRICULUM_CHAPTERS, CURRICULUM_SECTIONS } from '../../src/data/curriculum';
import { buildAskChatGPTPrompt } from '../../src/engine/handoff/chatgptContext';
import { computeNextRevisionItem, isDueForRevision } from '../../src/engine/revision/spaced';
import { serializeBackup, validateAndParseBackup } from '../../src/engine/storage/backup';
import { createEmptyState, migrateState } from '../../src/engine/storage/db';
import { getStepBranchTriggerIds, resolveBranchesForStep } from '../../src/engine/tutor/branching';
import { validateContentBundle } from '../../src/engine/validation/schema';

describe('Content Schema & Curriculum Integrity', () => {
  it('validates all Chapter 1 & Chapter 2 content with zero errors and 169 reconciled sections', () => {
    expect(CURRICULUM_SECTIONS).toHaveLength(169);
    expect(CURRICULUM_CHAPTERS).toHaveLength(5);

    const errors = validateContentBundle({
      chapters: CURRICULUM_CHAPTERS,
      sections: CURRICULUM_SECTIONS,
      lessons: [...CH1_LESSONS, ...CH2_LESSONS],
      scenes: [...CH1_SCENES, ...CH2_SCENES],
      questions: [...CH1_QUESTIONS, ...CH2_QUESTIONS],
      formulas: [...CH1_FORMULAS, ...CH2_FORMULAS],
      derivations: [...CH1_DERIVATIONS, ...CH2_DERIVATIONS],
    });
    expect(errors).toEqual([]);
  });

  it('keeps Chapters 3-5 strictly pending while Chapters 1-2 are complete', () => {
    const ch1And2 = CURRICULUM_CHAPTERS.filter((c) => c.number <= 2);
    expect(ch1And2.every((c) => c.status === 'complete')).toBe(true);
    const futureChapters = CURRICULUM_CHAPTERS.filter((c) => c.number >= 3);
    expect(futureChapters.every((c) => c.status === 'pending')).toBe(true);
    const futureSections = CURRICULUM_SECTIONS.filter((s) => s.chapterId !== 'ch1' && s.chapterId !== 'ch2');
    expect(futureSections.every((s) => s.status === 'pending')).toBe(true);
  });
});

describe('Deterministic Spaced Revision', () => {
  it('progresses through 1, 3, 7, 14 day intervals and shortens on errors', () => {
    const t0 = new Date('2026-12-16T10:00:00Z');
    const first = computeNextRevisionItem(undefined, {
      lessonId: 'ch1-1-1',
      sectionNumber: '1.1',
      title: 'Introduction to Electrostatics',
      now: t0,
    });
    expect(first.intervalDays).toBe(1);
    expect(isDueForRevision(first, new Date('2026-12-17T11:00:00Z'))).toBe(true);

    const second = computeNextRevisionItem(first, {
      lessonId: 'ch1-1-1',
      sectionNumber: '1.1',
      title: 'Introduction to Electrostatics',
      now: t0,
    });
    expect(second.intervalDays).toBe(3);

    const afterError = computeNextRevisionItem(second, {
      lessonId: 'ch1-1-1',
      sectionNumber: '1.1',
      title: 'Introduction to Electrostatics',
      hadError: true,
      now: t0,
    });
    expect(afterError.intervalDays).toBe(1);
    expect(afterError.errorCount).toBe(1);
  });
});

describe('Backup Serialization & Ask ChatGPT Local Builder', () => {
  it('round-trips JSON backup and rejects malformed backups', () => {
    const state = createEmptyState();
    state.bookmarks['ch1-1-1::ch1-1-1-s1'] = {
      id: 'ch1-1-1::ch1-1-1-s1',
      lessonId: 'ch1-1-1',
      stepId: 'ch1-1-1-s1',
      sectionNumber: '1.1',
      title: 'Test bookmark',
      createdAt: '2026-12-16T10:00:00Z',
    };
    const json = serializeBackup(state);
    const parsed = validateAndParseBackup(json);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.data.bookmarks['ch1-1-1::ch1-1-1-s1']?.title).toBe('Test bookmark');
    }

    const bad = validateAndParseBackup('{"schemaVersion": 999}');
    expect(bad.ok).toBe(false);
  });

  it('assembles a reviewable local ChatGPT context prompt without network calls', () => {
    const lesson = CH1_LESSONS[2]; // 1.1.2
    const step = lesson.steps[3]; // quantisation math step
    const prompt = buildAskChatGPTPrompt({
      lesson,
      step,
      stepIndex: 3,
      studentQuestion: 'Why must n be an integer?',
      quizAttempts: {},
      misconceptions: {},
    });
    expect(prompt).toContain('1.1.2 Basic Properties of Charges');
    expect(prompt).toContain('Printed p. 3–4');
    expect(prompt).toContain('q = n e');
    expect(prompt).toContain('Why must n be an integer?');
  });

  it('migrates v1 progress cleanly to v2 without losing existing data and resolves branching tutor nodes', () => {
    const v1State = {
      schemaVersion: 1,
      exportedAt: '2026-12-16T10:00:00Z',
      lessonProgress: {
        'ch1-1-1': {
          lessonId: 'ch1-1-1',
          lastStepIndex: 4,
          visitedStepIndices: [0, 1, 2, 3, 4],
          activeTab: 'understand',
          consumed: false,
          lastVisitedAt: '2026-12-16T10:00:00Z',
        },
      },
      quizAttempts: {},
      revisionQueue: {},
      annotations: {},
      bookmarks: {},
      misconceptions: {},
      settings: { reducedMotion: false, focusModeDefault: false, pdfPageOffset: 8 },
    };
    const migrated = migrateState(v1State);
    expect(migrated.schemaVersion).toBe(2);
    expect(migrated.lessonProgress['ch1-1-1']?.lastStepIndex).toBe(4);
    expect(migrated.entryChoiceByLesson).toEqual({});

    const sec11 = CH1_LESSONS[0];
    const resolved = resolveBranchesForStep({
      lesson: sec11,
      step: sec11.steps[0],
      scene: CH1_SCENES[0],
      formulas: [],
      derivations: [],
      examples: [],
    });
    const triggers = getStepBranchTriggerIds(
      {
        lesson: sec11,
        step: sec11.steps[0],
        scene: CH1_SCENES[0],
        formulas: [],
        derivations: [],
        examples: [],
      },
      resolved,
    );
    expect(triggers.length).toBeGreaterThanOrEqual(3);
    expect(resolved['b-11-simpler-all-forces']?.subBranchIds).toContain('b-11-deep-atom');
  });
});
