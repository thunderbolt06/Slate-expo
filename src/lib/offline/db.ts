import { Platform } from 'react-native';

/**
 * Tiny offline KV store for cached course list / last viewed course.
 * Uses expo-sqlite on native, localStorage on web. Treat as best-effort —
 * truth still lives on the backend.
 */
type KV = { get: (k: string) => Promise<string | null>; set: (k: string, v: string) => Promise<void> };

let cached: KV | null = null;

async function build(): Promise<KV> {
  if (Platform.OS === 'web') {
    return {
      get: async (k) => window.localStorage.getItem(k),
      set: async (k, v) => window.localStorage.setItem(k, v),
    };
  }
  const SQLite = await import('expo-sqlite');
  const db = await SQLite.openDatabaseAsync('slate-cache.db');
  await db.execAsync('CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT)');
  return {
    get: async (k) => {
      const row = await db.getFirstAsync<{ v: string }>('SELECT v FROM kv WHERE k = ?', k);
      return row?.v ?? null;
    },
    set: async (k, v) => {
      await db.runAsync('INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v=excluded.v', k, v);
    },
  };
}

export async function getCache(key: string): Promise<string | null> {
  cached ??= await build();
  return cached.get(key);
}

export async function setCache(key: string, value: string): Promise<void> {
  cached ??= await build();
  return cached.set(key, value);
}
