# Two Fold Beauty Salon (Dubai)

Full-stack web application for **Two Fold Beauty Salon** (Twofold Makeup Services · Dubai DET Trader License No. 1654268).

## Repository Structure

- `frontend/` — Next.js 16 (App Router, Tailwind CSS v4, standalone output)
- `backend/` — Express 5 + TypeScript + Drizzle ORM (`@libsql/client` / SQLite)
- `scraper/` — Original site dataset & media manifests

## Environment Setup

Copy `.env.example` to `.env` / `.env.local` in `backend/` and `frontend/` and configure production values before running.

### Backend (`backend/`)
```bash
npm install
npm run build
npm start
```

### Frontend (`frontend/`)
```bash
npm install
npm run build
npm start
```
