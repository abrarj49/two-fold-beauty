import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import fs from "fs";
import path from "path";
import { config } from "../config/index.js";
import * as schema from "./schema.js";

// Ensure data folder exists
const dbDir = path.dirname(path.resolve(config.dbPath));
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Initialize SQLite connection
export const sqlite = new Database(path.resolve(config.dbPath));

// Enable WAL mode & foreign keys for high concurrency & integrity
sqlite.pragma("journal_mode = WAL");
sqlite.pragma("foreign_keys = ON");

// Initialize Drizzle ORM instance
export const db = drizzle(sqlite, { schema });

