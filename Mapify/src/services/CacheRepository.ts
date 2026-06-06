import * as SQLite from 'expo-sqlite';
import { SearchResult } from '../types/map.types';

// بنفتح الـ database — لو مش موجود بيتعمل أوتوماتيك
const db = SQLite.openDatabaseSync('mapapp.db');

// بننشئ الجدول لو مش موجود
export function initDB() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS searches (
      query TEXT PRIMARY KEY,
      results TEXT NOT NULL,
      created_at INTEGER NOT NULL
    )
  `);
}

// نجيب نتايج من الـ DB
export function getCachedResults(query: string): SearchResult[] | null {
  const row = db.getFirstSync<{ results: string; created_at: number }>(
    'SELECT results, created_at FROM searches WHERE query = ?',
    [query]
  );

  if (!row) return null;

  // لو الـ cache أقدم من 24 ساعة — اعتبره منتهي
  const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
  if (row.created_at < oneDayAgo) return null;

  return JSON.parse(row.results);
}

// نحفظ نتايج في الـ DB
export function saveResults(query: string, results: SearchResult[]) {
  db.runSync(
    `INSERT OR REPLACE INTO searches (query, results, created_at)
     VALUES (?, ?, ?)`,
    [query, JSON.stringify(results), Date.now()]
  );
}