import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const DB_PATH = path.join(process.cwd(), "backend", "data", "portfolio.db");

let db: Database.Database;

export function getDb(): Database.Database {
  if (!db) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");
    migrate(db);
  }
  return db;
}

function migrate(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS resume_downloads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp TEXT NOT NULL,
      ip TEXT,
      user_agent TEXT,
      referrer TEXT,
      source TEXT,
      city TEXT,
      region TEXT,
      country TEXT,
      utm_source TEXT,
      utm_medium TEXT,
      utm_campaign TEXT
    );

    CREATE TABLE IF NOT EXISTS resume_views (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp TEXT NOT NULL,
      ip TEXT,
      user_agent TEXT,
      referrer TEXT,
      source TEXT,
      city TEXT,
      region TEXT,
      country TEXT,
      utm_source TEXT,
      utm_medium TEXT,
      utm_campaign TEXT
    );

    CREATE TABLE IF NOT EXISTS page_views (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp TEXT NOT NULL,
      path TEXT NOT NULL,
      ip TEXT,
      user_agent TEXT,
      referrer TEXT,
      source TEXT,
      city TEXT,
      region TEXT,
      country TEXT,
      utm_source TEXT,
      utm_medium TEXT,
      utm_campaign TEXT
    );
  `);

  // Add columns to existing tables if upgrading from older schema
  for (const table of ["resume_downloads", "resume_views", "page_views"]) {
    const cols = (db.pragma(`table_info(${table})`) as { name: string }[]).map((c) => c.name);
    if (!cols.includes("source"))       db.exec(`ALTER TABLE ${table} ADD COLUMN source TEXT`);
    if (!cols.includes("city"))         db.exec(`ALTER TABLE ${table} ADD COLUMN city TEXT`);
    if (!cols.includes("region"))       db.exec(`ALTER TABLE ${table} ADD COLUMN region TEXT`);
    if (!cols.includes("country"))      db.exec(`ALTER TABLE ${table} ADD COLUMN country TEXT`);
    if (!cols.includes("utm_source"))   db.exec(`ALTER TABLE ${table} ADD COLUMN utm_source TEXT`);
    if (!cols.includes("utm_medium"))   db.exec(`ALTER TABLE ${table} ADD COLUMN utm_medium TEXT`);
    if (!cols.includes("utm_campaign")) db.exec(`ALTER TABLE ${table} ADD COLUMN utm_campaign TEXT`);
  }
}
