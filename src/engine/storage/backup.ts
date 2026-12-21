import { z } from 'zod';
import { PROGRESS_SCHEMA_VERSION, type UserStateBackup } from '../../types/progress';
import { migrateState } from './db';

const BackupSchema = z.object({
  schemaVersion: z.number().int().min(1),
  exportedAt: z.string(),
  lessonProgress: z.record(z.unknown()),
  quizAttempts: z.record(z.unknown()),
  revisionQueue: z.record(z.unknown()),
  annotations: z.record(z.unknown()),
  bookmarks: z.record(z.unknown()),
  misconceptions: z.record(z.unknown()),
  settings: z.record(z.unknown()),
});

export function serializeBackup(state: UserStateBackup): string {
  const payload: UserStateBackup = {
    ...state,
    schemaVersion: PROGRESS_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
  };
  return JSON.stringify(payload, null, 2);
}

export function validateAndParseBackup(
  jsonText: string,
): { ok: true; data: UserStateBackup } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(jsonText);
    const result = BackupSchema.safeParse(parsed);
    if (!result.success) {
      return {
        ok: false,
        error: `Backup schema mismatch: ${result.error.issues[0]?.message ?? 'invalid structure'}`,
      };
    }
    if (result.data.schemaVersion > PROGRESS_SCHEMA_VERSION) {
      return {
        ok: false,
        error: `Backup version ${result.data.schemaVersion} is newer than supported version ${PROGRESS_SCHEMA_VERSION}.`,
      };
    }
    return { ok: true, data: migrateState(parsed) };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Invalid JSON file.',
    };
  }
}
