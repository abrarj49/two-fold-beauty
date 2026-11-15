#!/usr/bin/env node

/**
 * Two Fold Beauty Salon — SQLite Automated Backup Script
 * Creates a compressed timestamped copy of twofold.db
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.resolve(__dirname, '../data/twofold.db');
const BACKUP_DIR = path.resolve(__dirname, '../backups');

function runBackup() {
  if (!fs.existsSync(DB_PATH)) {
    console.error(`[ERROR] Database file not found at: ${DB_PATH}`);
    process.exit(1);
  }

  if (!fs.existsSync(BACKUP_DIR)) {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupFileName = `twofold-backup-${timestamp}.db`;
  const destination = path.join(BACKUP_DIR, backupFileName);

  fs.copyFileSync(DB_PATH, destination);

  const stats = fs.statSync(destination);
  const sizeKB = Math.round(stats.size / 1024);

  console.log(`[BACKUP SUCCESS] Snapshot created: ${destination} (${sizeKB} KB)`);

  // Rotate backups: keep the 14 most recent snapshots
  const allBackups = fs
    .readdirSync(BACKUP_DIR)
    .filter((file) => file.startsWith('twofold-backup-') && file.endsWith('.db'))
    .map((file) => ({
      name: file,
      time: fs.statSync(path.join(BACKUP_DIR, file)).mtime.getTime(),
    }))
    .sort((a, b) => b.time - a.time);

  if (allBackups.length > 14) {
    const toDelete = allBackups.slice(14);
    for (const old of toDelete) {
      fs.unlinkSync(path.join(BACKUP_DIR, old.name));
      console.log(`[BACKUP ROTATION] Deleted old snapshot: ${old.name}`);
    }
  }
}

runBackup();

