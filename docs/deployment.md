# Two Fold Beauty Salon — Production Deployment & Operations Guide

This guide details the complete deployment architecture, environment configurations, persistent database storage, and backup schedules for **Two Fold Beauty Salon** (`twofoldbeauty.ae`).

---

## 1. Architecture Overview

```
                      Internet / Clients
                             │
            ┌────────────────┴────────────────┐
            ▼                                 ▼
   Frontend (Next.js 16)            Backend (Express + SQLite)
  https://twofoldbeauty.ae          https://api.twofoldbeauty.ae
  (Hosted on Vercel / VPS)          (Hosted on VPS / PM2)
            │                                 │
            │   ISR (60s) & API Fetchers      │
            └────────────────────────────────►│
                                              ▼
                                    /backend/data/twofold.db
                                    (WAL Mode SQLite Database)
                                              │
                                    Daily Backup Cron (02:00)
                                              │
                                              ▼
                                     /backend/backups/
```

---

## 2. Frontend Deployment (Vercel or Cloudflare Pages)

### 2.1 Repository Setup
1. In Vercel, import the repository and set the **Root Directory** to `frontend`.
2. Framework Preset: **Next.js**.
3. Build Command: `npm run build`
4. Output Directory: `.next`

### 2.2 Environment Variables
Add the following in Vercel Project Settings ➔ Environment Variables:

| Variable | Value | Purpose |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `https://api.twofoldbeauty.ae/api/v1` | Production backend API endpoint |
| `REVALIDATE_SECRET` | *(Random 32-character secret)* | Key for on-demand `/api/revalidate` cache clearing |

---

## 3. Backend Deployment (Linux VPS / DigitalOcean / Hetzner)

### 3.1 Server Prerequisites
Install Node.js 20+, PM2, and Nginx:
```bash
sudo apt update && sudo apt install -y nodejs npm nginx
sudo npm install -g pm2
```

### 3.2 Backend Setup & Build
```bash
cd /var/www/two-fold-beauty/backend
npm install
npm run build
```

### 3.3 Production Environment File (`/backend/.env`)
```ini
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://twofoldbeauty.ae
JWT_SECRET=your_production_secure_jwt_secret_key_here
COOKIE_SECRET=your_production_cookie_secret_key_here
```

### 3.4 Process Management with PM2
Launch the API using the included `ecosystem.config.cjs`:
```bash
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

### 3.5 Nginx Reverse Proxy & SSL Configuration
Create `/etc/nginx/sites-available/api.twofoldbeauty.ae`:
```nginx
server {
    server_name api.twofoldbeauty.ae;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```
Enable the site and obtain a free Let's Encrypt SSL certificate:
```bash
sudo ln -s /etc/nginx/sites-available/api.twofoldbeauty.ae /etc/nginx/sites-enabled/
sudo certbot --nginx -d api.twofoldbeauty.ae
```

---

## 4. Automated Database Backup & Retention

The backend includes a zero-dependency automated backup script at `backend/scripts/backup-db.js` that snapshots the SQLite database and rotates to keep the 14 most recent backups.

### Setup Daily Cron Job
Open the server crontab:
```bash
crontab -e
```
Add the following line to run a daily backup snapshot every night at 02:00 AM:
```bash
0 2 * * * /usr/bin/node /var/www/two-fold-beauty/backend/scripts/backup-db.js >> /var/log/twofold-backup.log 2>&1
```

### Restoring from Backup
In the event of disaster recovery, restore by copying the desired snapshot:
```bash
pm2 stop two-fold-api
cp /var/www/two-fold-beauty/backend/backups/twofold-backup-YYYY-MM-DD.db /var/www/two-fold-beauty/backend/data/twofold.db
pm2 start two-fold-api
```

---

## 5. Domain & DNS Cutover Checklist

1. **New Domain (`twofoldbeauty.ae`):**
   - Add domain to Vercel (or Cloudflare).
   - Point `A` record `@` to Vercel IP `76.76.21.21` (or CNAME `cname.vercel-dns.com`).
   - Point `A` record `api` to your VPS public IP address.
   - Verify SSL generation in Vercel dashboard.

2. **Old Domain (`rorabeauty.ae`):**
   - In Cloudflare Page Rules or Registrar URL Forwarding:
     - Forward `*rorabeauty.ae/*` with `301 Permanent Redirect` to `https://twofoldbeauty.ae/$2`.
     - Maintains all existing search rankings and client bookmarks.

