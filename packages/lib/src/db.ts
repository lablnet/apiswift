import initSqlJs from 'sql.js';
import type { Database, SqlJsStatic } from 'sql.js';
import type { ApiRequest } from '@apiswift/store';

let db: Database | null = null;
let SQL: SqlJsStatic | null = null;

// Initialize the database
export const initDb = async (): Promise<void> => {
  if (db) return;
  
  SQL = await initSqlJs({
    // Load from CDN for simplicity in Vite without custom public file copies
    locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.2/${file}`
  });
  
  // Try to load existing db from localStorage
  const savedData = localStorage.getItem('apiswift_db');
  if (savedData) {
    const uInt8Array = new Uint8Array(savedData.split(',').map(Number));
    db = new SQL.Database(uInt8Array);
  } else {
    db = new SQL.Database();
    // Create tables
    db.run(`
      CREATE TABLE history (
        id TEXT PRIMARY KEY,
        method TEXT,
        url TEXT,
        headers TEXT,
        body TEXT,
        timestamp INTEGER
      );
    `);
    saveDb();
  }
};

const saveDb = () => {
  if (!db) return;
  const data = db.export();
  const arr = Array.from(data);
  localStorage.setItem('apiswift_db', arr.join(','));
};

export const saveRequestToHistory = async (req: ApiRequest): Promise<void> => {
  if (!db) await initDb();
  
  const timestamp = Date.now();
  const headersStr = JSON.stringify(req.headers);
  
  db!.run(
    'INSERT OR REPLACE INTO history (id, method, url, headers, body, timestamp) VALUES (?, ?, ?, ?, ?, ?)',
    [req.id, req.method, req.url, headersStr, req.body, timestamp]
  );
  saveDb();
};

export const getHistory = async (): Promise<ApiRequest[]> => {
  if (!db) await initDb();
  
  const res = db!.exec('SELECT * FROM history ORDER BY timestamp DESC');
  if (res.length === 0) return [];
  
  return res[0].values.map((row: any[]) => ({
    id: row[0],
    method: row[1],
    url: row[2],
    headers: JSON.parse(row[3]),
    body: row[4],
    timestamp: row[5]
  }));
};
