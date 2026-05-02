import initSqlJs from 'sql.js';
import type { Database, SqlJsStatic } from 'sql.js';
import type { ApiRequest } from '@apiswift/store';

let db: Database | null = null;
let SQL: SqlJsStatic | null = null;

// Helper to convert Uint8Array to Base64
const uint8ToBase64 = (arr: Uint8Array): string => {
  let binary = '';
  const len = arr.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(arr[i]);
  }
  return btoa(binary);
};

// Helper to convert Base64 to Uint8Array
const base64ToUint8 = (base64: string): Uint8Array => {
  const binary = atob(base64);
  const len = binary.length;
  const arr = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    arr[i] = binary.charCodeAt(i);
  }
  return arr;
};

// Initialize the database
export const initDb = async (): Promise<void> => {
  if (db) return;

  try {
    SQL = await initSqlJs({
      // Use unpkg as it's more reliable for this specific file
      locateFile: file => `https://unpkg.com/sql.js@1.10.2/dist/${file}`
    });

    const savedData = localStorage.getItem('apiswift_db_v3');
    if (savedData) {
      try {
        const uInt8Array = base64ToUint8(savedData);
        db = new SQL.Database(uInt8Array);
        // Ensure schema is up to date (Phase 4: Headers Raw mode)
        updateSchema();
      } catch (e) {
        try {
          const uInt8Array = new Uint8Array(savedData.split(',').map(Number));
          db = new SQL.Database(uInt8Array);
          updateSchema();
        } catch (e2) {
          console.error('Failed to load DB, creating fresh one');
          db = new SQL.Database();
          createTables();
        }
      }
    } else {
      db = new SQL.Database();
      createTables();
    }
  } catch (err) {
    console.error('CRITICAL: WASM Initialization failed', err);
    throw err;
  }
};

const updateSchema = () => {
  if (!db) return;
  // Add columns if they don't exist
  try { db.run('ALTER TABLE history ADD COLUMN headerType TEXT DEFAULT "form"'); } catch(e) {}
  try { db.run('ALTER TABLE history ADD COLUMN rawHeaders TEXT'); } catch(e) {}
  try { db.run('ALTER TABLE saved_requests ADD COLUMN headerType TEXT DEFAULT "form"'); } catch(e) {}
  try { db.run('ALTER TABLE saved_requests ADD COLUMN rawHeaders TEXT'); } catch(e) {}
  saveDb();
};

const createTables = () => {
  if (!db) return;
  db.run(`
    CREATE TABLE IF NOT EXISTS history (
      id TEXT PRIMARY KEY,
      method TEXT,
      url TEXT,
      headers TEXT,
      headerType TEXT DEFAULT "form",
      rawHeaders TEXT,
      params TEXT,
      body TEXT,
      bodyType TEXT,
      formBody TEXT,
      authType TEXT,
      bearerToken TEXT,
      basicUser TEXT,
      basicPass TEXT,
      timestamp INTEGER
    );
    
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      name TEXT,
      created_at INTEGER
    );
    
    CREATE TABLE IF NOT EXISTS saved_requests (
      id TEXT PRIMARY KEY,
      project_id TEXT,
      name TEXT,
      method TEXT,
      url TEXT,
      headers TEXT,
      headerType TEXT DEFAULT "form",
      rawHeaders TEXT,
      params TEXT,
      body TEXT,
      bodyType TEXT,
      formBody TEXT,
      authType TEXT,
      bearerToken TEXT,
      basicUser TEXT,
      basicPass TEXT,
      updated_at INTEGER,
      FOREIGN KEY(project_id) REFERENCES projects(id) ON DELETE CASCADE
    );
  `);
  saveDb();
};

const saveDb = () => {
  if (!db) return;
  const data = db.export();
  const base64 = uint8ToBase64(data);
  localStorage.setItem('apiswift_db_v3', base64);
};

export const saveRequestToHistory = async (req: ApiRequest): Promise<void> => {
  if (!db) await initDb();

  const timestamp = Date.now();
  const headersStr = JSON.stringify(req.headers || []);
  const paramsStr = JSON.stringify(req.params || []);
  const formBodyStr = JSON.stringify(req.formBody || []);

  db!.run(
    'INSERT OR REPLACE INTO history (id, method, url, headers, headerType, rawHeaders, params, body, bodyType, formBody, authType, bearerToken, basicUser, basicPass, timestamp) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [req.id, req.method, req.url, headersStr, req.headerType, req.rawHeaders || null, paramsStr, req.body, req.bodyType, formBodyStr, req.authType, req.bearerToken, req.basicUser, req.basicPass, timestamp]
  );
  saveDb();
};

export const getHistory = async (): Promise<ApiRequest[]> => {
  if (!db) await initDb();

  const res = db!.exec('SELECT * FROM history ORDER BY timestamp DESC LIMIT 50');
  if (res.length === 0) return [];

  return res[0].values.map((row: any[]) => ({
    id: row[0],
    method: row[1],
    url: row[2],
    headers: JSON.parse(row[3] || '[]'),
    headerType: row[4] || 'form',
    rawHeaders: row[5] || '',
    params: JSON.parse(row[6] || '[]'),
    body: row[7] || '',
    bodyType: row[8] || 'json',
    formBody: JSON.parse(row[9] || '[]'),
    authType: row[10] || 'none',
    bearerToken: row[11] || '',
    basicUser: row[12] || '',
    basicPass: row[13] || '',
    timestamp: row[14]
  }));
};

export interface Project {
  id: string;
  name: string;
  created_at: number;
}

export interface SavedRequest extends ApiRequest {
  project_id: string;
  name: string;
}

export const createProject = async (id: string, name: string): Promise<void> => {
  if (!db) await initDb();
  db!.run('INSERT INTO projects (id, name, created_at) VALUES (?, ?, ?)', [id, name, Date.now()]);
  saveDb();
};

export const getProjects = async (): Promise<Project[]> => {
  if (!db) await initDb();
  const res = db!.exec('SELECT * FROM projects ORDER BY created_at DESC');
  if (res.length === 0) return [];
  return res[0].values.map((row: any[]) => ({
    id: row[0],
    name: row[1],
    created_at: row[2]
  }));
};

export const saveRequestToProject = async (req: SavedRequest): Promise<void> => {
  if (!db) await initDb();
  const headersStr = JSON.stringify(req.headers || []);
  const paramsStr = JSON.stringify(req.params || []);
  const formBodyStr = JSON.stringify(req.formBody || []);

  db!.run(
    'INSERT OR REPLACE INTO saved_requests (id, project_id, name, method, url, headers, headerType, rawHeaders, params, body, bodyType, formBody, authType, bearerToken, basicUser, basicPass, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [req.id, req.project_id, req.name, req.method, req.url, headersStr, req.headerType, req.rawHeaders || null, paramsStr, req.body, req.bodyType, formBodyStr, req.authType, req.bearerToken, req.basicUser, req.basicPass, Date.now()]
  );
  saveDb();
};

export const getProjectRequests = async (project_id: string): Promise<SavedRequest[]> => {
  if (!db) await initDb();
  const stmt = db!.prepare('SELECT * FROM saved_requests WHERE project_id = ? ORDER BY updated_at DESC');
  stmt.bind([project_id]);
  const results: SavedRequest[] = [];
  while (stmt.step()) {
    const row = stmt.get();
    results.push({
      id: row[0] as string,
      project_id: row[1] as string,
      name: row[2] as string,
      method: row[3] as any,
      url: row[4] as string,
      headers: JSON.parse((row[5] as string) || '[]'),
      headerType: (row[6] as any) || 'form',
      rawHeaders: row[7] as string,
      params: JSON.parse((row[8] as string) || '[]'),
      body: row[9] as string,
      bodyType: (row[10] as any) || 'json',
      formBody: JSON.parse((row[11] as string) || '[]'),
      authType: row[12] as any,
      bearerToken: row[13] as string,
      basicUser: row[14] as string,
      basicPass: row[15] as string,
      timestamp: row[16] as number
    });
  }
  stmt.free();
  return results;
};

export const deleteProject = async (id: string): Promise<void> => {
  if (!db) await initDb();
  db!.run('DELETE FROM projects WHERE id = ?', [id]);
  db!.run('DELETE FROM saved_requests WHERE project_id = ?', [id]);
  saveDb();
};
