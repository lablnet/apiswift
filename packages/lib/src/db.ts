import initSqlJs from 'sql.js';
import type { Database, SqlJsStatic } from 'sql.js';
import type { ApiRequest } from '@apiswift/store';

let db: Database | null = null;
let SQL: SqlJsStatic | null = null;

// Initialize the database
export const initDb = async (): Promise<void> => {
  if (db) return;

  SQL = await initSqlJs({
    locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.2/${file}`
  });

  // Use v3 key to force a fresh schema for Phase 3 (new body types)
  const savedData = localStorage.getItem('apiswift_db_v3');
  if (savedData) {
    const uInt8Array = new Uint8Array(savedData.split(',').map(Number));
    db = new SQL.Database(uInt8Array);
  } else {
    db = new SQL.Database();
    db.run(`
      CREATE TABLE history (
        id TEXT PRIMARY KEY,
        method TEXT,
        url TEXT,
        headers TEXT,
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
      
      CREATE TABLE projects (
        id TEXT PRIMARY KEY,
        name TEXT,
        created_at INTEGER
      );
      
      CREATE TABLE saved_requests (
        id TEXT PRIMARY KEY,
        project_id TEXT,
        name TEXT,
        method TEXT,
        url TEXT,
        headers TEXT,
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
  }
};

const saveDb = () => {
  if (!db) return;
  const data = db.export();
  const arr = Array.from(data);
  localStorage.setItem('apiswift_db_v3', arr.join(','));
};

export const saveRequestToHistory = async (req: ApiRequest): Promise<void> => {
  if (!db) await initDb();

  const timestamp = Date.now();
  const headersStr = JSON.stringify(req.headers || []);
  const paramsStr = JSON.stringify(req.params || []);
  const formBodyStr = JSON.stringify(req.formBody || []);

  db!.run(
    'INSERT OR REPLACE INTO history (id, method, url, headers, params, body, bodyType, formBody, authType, bearerToken, basicUser, basicPass, timestamp) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [req.id, req.method, req.url, headersStr, paramsStr, req.body, req.bodyType, formBodyStr, req.authType, req.bearerToken, req.basicUser, req.basicPass, timestamp]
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
    headers: JSON.parse(row[3] || '[]'),
    params: JSON.parse(row[4] || '[]'),
    body: row[5],
    bodyType: row[6] || 'json',
    formBody: JSON.parse(row[7] || '[]'),
    authType: row[8],
    bearerToken: row[9],
    basicUser: row[10],
    basicPass: row[11],
    timestamp: row[12]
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
    'INSERT OR REPLACE INTO saved_requests (id, project_id, name, method, url, headers, params, body, bodyType, formBody, authType, bearerToken, basicUser, basicPass, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [req.id, req.project_id, req.name, req.method, req.url, headersStr, paramsStr, req.body, req.bodyType, formBodyStr, req.authType, req.bearerToken, req.basicUser, req.basicPass, Date.now()]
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
      params: JSON.parse((row[6] as string) || '[]'),
      body: row[7] as string,
      bodyType: (row[8] as any) || 'json',
      formBody: JSON.parse((row[9] as string) || '[]'),
      authType: row[10] as any,
      bearerToken: row[11] as string,
      basicUser: row[12] as string,
      basicPass: row[13] as string,
      timestamp: row[14] as number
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
