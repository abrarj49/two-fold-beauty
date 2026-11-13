# Two Fold Beauty Salon — 301 Permanent Redirect Strategy

This document details the complete 301 migration mapping from the legacy domain (`https://rorabeauty.ae/`, brand **Rora Beauty**) to the new brand domain (**Two Fold Beauty Salon**, `https://twofoldbeauty.ae/`).

---

## 1. Domain-Level Redirection (DNS / Cloudflare / Registrar)

Because the old domain `rorabeauty.ae` is expiring or being redirected, configure a Cloudflare Page Rule or Dynamic Redirect at the DNS registrar level:

```
Source:      *rorabeauty.ae/*
Status code: 301 Permanent Redirect
Destination: https://twofoldbeauty.ae/$2
```

This ensures any external backlinks or existing client bookmarks arriving at `rorabeauty.ae` are seamlessly forwarded to the identical path on `twofoldbeauty.ae` while transferring all historical Google PageRank and SEO equity.

---

## 2. Path-Level 301 Redirect Table

The following redirects are configured directly within `next.config.ts` so that whether a user visits the legacy paths on `rorabeauty.ae` or internal legacy links, they automatically land on the modern Two Fold route:

| Legacy Rora Beauty URL | New Two Fold Route | Redirect Type | Reason |
|---|---|---|---|
| `/portfolio` | `/gallery` | 301 Permanent | Rebranded to Visual Anthology |
| `/pricing` | `/packages` | 301 Permanent | Directs clients to curated bundles & transparent prices |
| `/faq` | `/contact` | 301 Permanent | Integrated FAQ accordion on concierge page |
| `/faqs` | `/contact` | 301 Permanent | Alias plural redirect |
| `/booking` | `/book` | 301 Permanent | Standardized booking flow |
| `/appointment` | `/book` | 301 Permanent | Legacy alias |
| `/services/bridal` | `/services/makeup/bridal-makeup` | 301 Permanent | Deep-link to primary bridal service |
| `/services/henna` | `/services/henna` | 301 Permanent | Direct category match |
| `/services/hair` | `/services/hair` | 301 Permanent | Direct category match |
| `/services/manicure` | `/services/manicure-pedicure` | 301 Permanent | Merged nail category |
| `/services/pedicure` | `/services/manicure-pedicure` | 301 Permanent | Merged nail category |
| `/services/facial` | `/services/facial` | 301 Permanent | Direct category match |
| `/services/waxing` | `/services/waxing-threading` | 301 Permanent | Complete waxing & threading service |
| `/services/kids` | `/services/kids` | 301 Permanent | Direct category match |
| `/services/packages` | `/packages` | 301 Permanent | Dedicated packages hub |
| `/story` | `/about` | 301 Permanent | Brand heritage page |

---

## 3. Server Configuration Snippets

### Nginx (if deployed on VPS)
```nginx
server {
    listen 80;
    listen 443 ssl;
    server_name rorabeauty.ae www.rorabeauty.ae;

    # SSL certificates for rorabeauty.ae
    ssl_certificate /etc/letsencrypt/live/rorabeauty.ae/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/rorabeauty.ae/privkey.pem;

    return 301 https://twofoldbeauty.ae$request_uri;
}
```

### Apache `.htaccess`
```apache
RewriteEngine On
RewriteCond %{HTTP_HOST} ^(?:www\.)?rorabeauty\.ae$ [NC]
RewriteRule ^(.*)$ https://twofoldbeauty.ae/$1 [R=301,L]
```

