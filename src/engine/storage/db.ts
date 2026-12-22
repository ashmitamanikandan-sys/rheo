import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import {
  PROGRESS_SCHEMA_VERSION,
  type AppSettings,
  type BookmarkRecord,
  type LessonProgress,
  type MisconceptionRecord,
  type QuizAttemptRecord,
  type RevisionScheduleItem,
  type StepAnnotation,
  type UserStateBackup,
} from '../../types/progress';

interface RheoDBSchema extends DBSchema {
  kv: {
    key: string;
    value: unknown;
  };
  pdfFiles: {
    key: string;
    value: {
      id: string;
      name: string;
      size: number;
      numPages: number;
      importedAt: string;
      buffer: ArrayBuffer;
    };
  };
}

const DB_NAME = 'rheo-local-db';
const DB_VERSION = 1;
const STATE_STORAGE_KEY = 'rheo.userState.v1';

export const DEFAULT_SETTINGS: AppSettings = {
  reducedMotion: false,
  focusModeDefault: false,
  pdfPageOffset: 8,
};

export function createEmptyState(): UserStateBackup {
  return {
    schemaVersion: PROGRESS_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    lessonProgress: {},
    quizAttempts: {},
    revisionQueue: {},
    annotations: {},
    bookmarks: {},
    misconceptions: {},
    entryChoiceByLesson: {},
    settings: { ...DEFAULT_SETTINGS },
  };
}

let dbPromise: Promise<IDBPDatabase<RheoDBSchema>> | null = null;

function getDb(): Promise<IDBPDatabase<RheoDBSchema>> {
  if (!dbPromise) {
    dbPromise = openDB<RheoDBSchema>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('kv')) {
          db.createObjectStore('kv');
        }
        if (!db.objectStoreNames.contains('pdfFiles')) {
          db.createObjectStore('pdfFiles', { keyPath: 'id' });
        }
      },
    });
  }
  return dbPromise;
}

export function migrateState(raw: unknown): UserStateBackup {
  if (!raw || typeof raw !== 'object') {
    return createEmptyState();
  }
  const obj = raw as Partial<UserStateBackup>;
  const base = createEmptyState();
  return {
    schemaVersion: PROGRESS_SCHEMA_VERSION,
    exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : base.exportedAt,
    lessonProgress:
      obj.lessonProgress && typeof obj.lessonProgress === 'object' ? obj.lessonProgress : {},
    quizAttempts: obj.quizAttempts && typeof obj.quizAttempts === 'object' ? obj.quizAttempts : {},
    revisionQueue:
      obj.revisionQueue && typeof obj.revisionQueue === 'object' ? obj.revisionQueue : {},
    annotations: obj.annotations && typeof obj.annotations === 'object' ? obj.annotations : {},
    bookmarks: obj.bookmarks && typeof obj.bookmarks === 'object' ? obj.bookmarks : {},
    misconceptions:
      obj.misconceptions && typeof obj.misconceptions === 'object' ? obj.misconceptions : {},
    entryChoiceByLesson:
      obj.entryChoiceByLesson && typeof obj.entryChoiceByLesson === 'object'
        ? obj.entryChoiceByLesson
        : {},
    settings: {
      ...DEFAULT_SETTINGS,
      ...(obj.settings && typeof obj.settings === 'object' ? obj.settings : {}),
    },
  };
}

export function loadUserStateSync(): UserStateBackup {
  try {
    const raw = window.localStorage.getItem(STATE_STORAGE_KEY);
    if (raw) {
      return migrateState(JSON.parse(raw));
    }
  } catch {
    // Ignore storage read failure
  }
  return createEmptyState();
}

export async function loadUserState(): Promise<UserStateBackup> {
  try {
    const db = await getDb();
    const stored = await db.get('kv', STATE_STORAGE_KEY);
    if (stored) {
      return migrateState(stored);
    }
  } catch {
    // Fall back to localStorage when IndexedDB is unavailable
  }

  try {
    const raw = window.localStorage.getItem(STATE_STORAGE_KEY);
    if (raw) {
      return migrateState(JSON.parse(raw));
    }
  } catch {
    // Ignore storage read failure
  }

  return createEmptyState();
}

export async function saveUserState(state: UserStateBackup): Promise<void> {
  const payload: UserStateBackup = {
    ...state,
    schemaVersion: PROGRESS_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(STATE_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota error in fallback mirror
  }

  try {
    const db = await getDb();
    await db.put('kv', payload, STATE_STORAGE_KEY);
  } catch {
    // localStorage mirror already attempted
  }
}

export async function saveImportedPdf(
  file: File,
  numPages: number,
  buffer: ArrayBuffer,
): Promise<void> {
  const db = await getDb();
  await db.put('pdfFiles', {
    id: 'vol1-textbook',
    name: file.name,
    size: file.size,
    numPages,
    importedAt: new Date().toISOString(),
    buffer,
  });
}

export async function loadImportedPdf(): Promise<{
  name: string;
  size: number;
  numPages: number;
  importedAt: string;
  buffer: ArrayBuffer;
} | null> {
  try {
    const db = await getDb();
    const record = await db.get('pdfFiles', 'vol1-textbook');
    return record ?? null;
  } catch {
    return null;
  }
}

export async function clearImportedPdf(): Promise<void> {
  try {
    const db = await getDb();
    await db.delete('pdfFiles', 'vol1-textbook');
  } catch {
    // Ignore
  }
}

export type {
  LessonProgress,
  QuizAttemptRecord,
  RevisionScheduleItem,
  StepAnnotation,
  BookmarkRecord,
  MisconceptionRecord,
};
