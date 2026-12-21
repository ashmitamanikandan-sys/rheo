import type { RevisionScheduleItem } from '../../types/progress';

/**
 * Transparent deterministic spaced-revision intervals (in days).
 * Not presented as an adaptive ML algorithm; shortened on repeat errors.
 */
export const DETERMINISTIC_INTERVALS_DAYS = [1, 3, 7, 14] as const;

export function computeNextRevisionItem(
  existing: RevisionScheduleItem | undefined,
  params: {
    lessonId: string;
    sectionNumber: string;
    title: string;
    hadError?: boolean;
    now?: Date;
  },
): RevisionScheduleItem {
  const now = params.now ?? new Date();
  const prevReps = existing?.repetitionCount ?? 0;
  const prevErrors = existing?.errorCount ?? 0;

  let nextRepIndex: number;
  let errorCount = prevErrors;

  if (params.hadError) {
    errorCount += 1;
    // Shorten interval on error (drop back to 1 day if repeat error, else step back one slot)
    nextRepIndex = errorCount >= 2 ? 0 : Math.max(0, prevReps - 1);
  } else {
    nextRepIndex = existing
      ? Math.min(DETERMINISTIC_INTERVALS_DAYS.length - 1, prevReps + 1)
      : 0;
  }

  const intervalDays = DETERMINISTIC_INTERVALS_DAYS[nextRepIndex];
  const nextDate = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);

  return {
    lessonId: params.lessonId,
    sectionNumber: params.sectionNumber,
    title: params.title,
    intervalDays,
    repetitionCount: nextRepIndex,
    errorCount,
    lastReviewedAt: now.toISOString(),
    nextReviewAt: nextDate.toISOString(),
  };
}

export function isDueForRevision(item: RevisionScheduleItem, now = new Date()): boolean {
  return new Date(item.nextReviewAt).getTime() <= now.getTime();
}
