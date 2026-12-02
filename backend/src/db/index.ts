import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import { config } from "../config/index.js";
import * as schema from "./schema.js";

// Determine DB URL (Turso cloud or local file)
let dbUrl = process.env.TURSO_DATABASE_URL;

if (!dbUrl) {
  let dbFilePath = path.resolve(config.dbPath);

  // In Vercel serverless environment, copy seed database to /tmp if it doesn't exist yet
  if (process.env.VERCEL) {
    const tmpDbPath = "/tmp/twofold.db";
    if (!fs.existsSync(tmpDbPath)) {
      if (fs.existsSync(dbFilePath)) {
        try {
          fs.copyFileSync(dbFilePath, tmpDbPath);
        } catch (e) {
          console.warn("Could not copy seed DB to /tmp:", e);
        }
      }
    }
    dbFilePath = tmpDbPath;
  } else {
    const dbDir = path.dirname(dbFilePath);
    if (!fs.existsSync(dbDir)) {
      fs.mkdirSync(dbDir, { recursive: true });
    }
  }

  dbUrl = pathToFileURL(dbFilePath).toString();
}

// Initialize LibSQL connection (Pure JS, Vercel & Turso ready)
export const client = createClient({
  url: dbUrl,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

// Initialize Drizzle ORM instance
export const db = drizzle(client, { schema });

