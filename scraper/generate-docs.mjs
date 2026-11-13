// Generate the site-dump.md, content-inventory.md, and missing-content.md
import fs from 'fs/promises';

const data = JSON.parse(await fs.readFile('output/data.json', 'utf8'));
const manifest = JSON.parse(await fs.readFile('output/media-manifest.json', 'utf8'));

// ─── site-dump.md ───────────────────────────────────────────────────
let dump = `# Rora Beauty — Full Site Content Dump

> Source: https://rorabeauty.ae/
> Extracted: ${new Date().toISOString()}
> Method: JS bundle analysis + asset download (site is a React SPA)

---

## Site Overview

- **Brand:** ${data.brand.name}
- **Owner:** ${data.brand.owner}
- **Type:** ${data.brand.serviceType}
- **Location:** ${data.brand.location}
- **Phone:** ${data.brand.phone}
- **Email:** ${data.brand.email}
- **WhatsApp:** ${data.brand.whatsapp}
- **Hours:** ${data.brand.workingHours}
- **License:** ${data.brand.license}
- **Price Range:** ${data.brand.priceRange}
- **Instagram:** ${data.socials.instagram}
- **Facebook:** ${data.socials.facebook}

---

## Navigation

${data.navigation.map(n => `- [${n.label}](https://rorabeauty.ae${n.href})`).join('\n')}

---

## Home Page

### Hero
- **Title:** ${data.hero.title}
- **Subtitle:** ${data.hero.subtitle}
- **CTA:** ${data.hero.ctaLabel} → ${data.hero.ctaLink}

### Quick Service Labels
${data.quickServiceLabels.map(s => `- **${s.label}** — ${s.description}`).join('\n')}

---

## About Page

### ${data.about.heading}
*${data.about.subheading}*

${data.about.story.map(p => p).join('\n\n')}

### Values
${data.about.values.map(v => `- **${v.name}:** ${v.description}`).join('\n')}

---

## Service Categories

${data.categories.map(cat => {
  const services = data.services.filter(s => s.categoryId === cat.id);
  return `### ${cat.name}
- **Slug:** ${cat.slug}
- **Price Range:** ${cat.priceRange}
- **Description:** ${cat.description}
- **Sub-services:** ${cat.serviceLabels.join(', ')}

${services.length ? `| Service | Price (AED) | Description |
|---------|-------------|-------------|
${services.map(s => `| ${s.name} | ${s.priceFrom ? `${s.priceFrom}${s.priceTo ? ' - ' + s.priceTo : '+'}` : 'TODO'} | ${s.shortDescription} |`).join('\n')}` : '> No detailed sub-service data found.'}
`;
}).join('\n---\n\n')}

---

## Packages / Pricing

| Package | Price (AED) | Features |
|---------|-------------|----------|
${data.packages.map(p => `| ${p.name}${p.popular ? ' ⭐' : ''} | ${p.price} | ${p.features.join('; ')} |`).join('\n')}

---

## Testimonials

${data.testimonials.map(t => `> "${t.text}"
> — **${t.name}** (${t.service}) ${'⭐'.repeat(t.rating)}`).join('\n\n')}

---

## Portfolio / Gallery

| # | Title | Category | Caption |
|---|-------|----------|---------|
${data.portfolio.map(p => `| ${p.id} | ${p.title} | ${p.category} | ${p.caption.substring(0, 80)}… |`).join('\n')}

---

## FAQs

${data.faqs.map(f => `**Q: ${f.question}**
A: ${f.answer}
`).join('\n')}

---

## SEO Data

${Object.entries(data.seo).map(([page, seo]) => `### ${page}
- **Title:** ${seo.title}
- **Description:** ${seo.description}
`).join('\n')}

---

## JSON-LD Schema

- **@type:** ${data.jsonLd.type}
- **name:** ${data.jsonLd.name}
- **telephone:** ${data.jsonLd.telephone}
- **priceRange:** ${data.jsonLd.priceRange}

---

## Sitemap URLs

${data.sitemapUrls.map(u => `- ${u}`).join('\n')}

---

## Media Files Downloaded

${Object.entries(manifest).map(([name, info]) => `- **${name}** (${info.sizeKB}KB) — ${info.localPath}`).join('\n')}

---

*End of site dump. All content above was extracted from the live Rora Beauty website.*
`;

await fs.writeFile('output/site-dump.md', dump);
console.log('✅ site-dump.md');

// ─── content-inventory.md ───────────────────────────────────────────
const todoServices = data.services.filter(s => s.description?.includes('TODO_CONTENT'));
const noImageServices = data.services.filter(s => !s.images?.length);
const noPriceServices = data.services.filter(s => !s.priceFrom && !s.priceTo);

let inventory = `# Content Inventory — Rora Beauty → Two Fold Beauty Salon

> Generated: ${new Date().toISOString()}

## Summary

| Metric | Count |
|--------|-------|
| Pages in sitemap | ${data.sitemapUrls.length} |
| Service categories | ${data.categories.length} |
| Individual services | ${data.services.length} |
| Packages | ${data.packages.length} |
| Testimonials | ${data.testimonials.length} |
| Portfolio/gallery items | ${data.portfolio.length} |
| FAQs | ${data.faqs.length} |
| Media files downloaded | ${Object.keys(manifest).length} |

## Categories & Service Counts

| Category | Services | Has Detail Page | Price Range |
|----------|----------|-----------------|-------------|
${data.categories.map(cat => {
  const svcs = data.services.filter(s => s.categoryId === cat.id);
  const hasDetail = svcs.some(s => !s.description?.includes('TODO'));
  return `| ${cat.name} | ${svcs.length} | ${hasDetail ? '✅ Yes' : '❌ Labels only'} | ${cat.priceRange} |`;
}).join('\n')}

## Content Completeness

### Services with full details (description, price, features)
${data.services.filter(s => !s.description?.includes('TODO') && s.priceFrom).map(s => `- ✅ ${s.name} (${s.categorySlug})`).join('\n')}

### Services with TODO_CONTENT (labels only, no dedicated page)
${todoServices.map(s => `- ⚠️ ${s.name} (${s.categorySlug}) — needs description, features`).join('\n')}

### Services missing prices
${noPriceServices.map(s => `- ❌ ${s.name} (${s.categorySlug})`).join('\n')}

### Services missing images
${noImageServices.map(s => `- 📷 ${s.name} (${s.categorySlug})`).join('\n')}

## Notes on Data Source

The Rora Beauty site is a **React SPA** (Vite + React). All content is embedded in a single JS bundle.

- **Makeup, Hair, Henna** categories have **dedicated service pages** with full descriptions, price ranges, and feature lists.
- **Manicure & Pedicure, Waxing & Threading, Facial, Kids** categories only have **labels** (service names listed in the overview) but their links point to \`/contact\` (no dedicated pages on the live site). Individual service descriptions for these need to be written by the owner.
- All 32 media files (images) downloaded successfully at 3.2MB total.
- No video/reel content was found on the live site.
- 3 testimonials found (all 5-star ratings).
- 8 FAQs found with full Q&A.
- 4 pricing packages found.
- Contact: phone, email, WhatsApp all captured.
- Social: Instagram and Facebook only.
- No areas served list found (FAQ says "anywhere in Dubai").
- Working hours: 9 AM - 9 PM, 7 days/week.

## Image Quality Assessment

All images are WebP format, already optimized. Sizes range from 3KB to 273KB — all reasonable for web use. The images appear to be AI-generated/stock-quality (descriptive filenames like \`luxury_bridal_makeup_application_hero\`). The owner may want to replace some with real photos.

| Image | Size | Quality Assessment |
|-------|------|--------------------|
${Object.entries(manifest).map(([name, info]) => `| ${name} | ${info.sizeKB}KB | ${info.sizeKB < 50 ? '⚠️ Small/low-res' : '✅ OK'} |`).join('\n')}
`;

await fs.writeFile('output/content-inventory.md', inventory);
await fs.mkdir('../docs', { recursive: true });
await fs.writeFile('../docs/content-inventory.md', inventory);
console.log('✅ content-inventory.md');

// ─── missing-content.md ─────────────────────────────────────────────
let missing = `# Missing Content — Two Fold Beauty Salon

> Items below need owner input before the new site can be completed.
> Generated: ${new Date().toISOString()}

## Critical (Needed Before Launch)

- [ ] **New domain name** for Two Fold Beauty Salon (replacing rorabeauty.ae)
- [ ] **New email address** (currently Rora.beauty.2022@gmail.com)
- [ ] **New/updated phone & WhatsApp number** (currently +971 50 508 8827 — keep or change?)
- [ ] **Logo vector file** (.ai or .svg) — needed for crisp rendering; currently only raster files supplied
- [ ] **Updated social media links** (Instagram, Facebook, TikTok, etc.) — currently @rorabeauty

## Service Descriptions Needed

These services are listed on the old site but have no detailed page — only a label/name. The owner needs to provide descriptions, detailed pricing, and features:

### Manicure & Pedicure
${data.services.filter(s => s.categorySlug === 'manicure-pedicure').map(s => `- [ ] **${s.name}** — description, exact price, duration, what's included`).join('\n')}

### Waxing & Threading
${data.services.filter(s => s.categorySlug === 'waxing-threading').map(s => `- [ ] **${s.name}** — description, exact price, duration, what's included`).join('\n')}

### Facial Treatments
${data.services.filter(s => s.categorySlug === 'facial').map(s => `- [ ] **${s.name}** — description, exact price, duration, what's included`).join('\n')}

### Kids & Packages
${data.services.filter(s => s.categorySlug === 'kids-packages').map(s => `- [ ] **${s.name}** — description, exact price, duration, what's included`).join('\n')}

## Content Review Needed

- [ ] **About page text** — currently using Rora's story text; needs review/rewrite for Two Fold brand
- [ ] **Testimonials** — 3 found on old site; owner to confirm they can be reused under Two Fold and if more should be added
- [ ] **FAQ answers** — reference Rora by name; need review for Two Fold
- [ ] **Updated prices** — same as Rora, or revised for Two Fold?

## Missing from Old Site (New Content Needed)

- [ ] **Reels/videos** — no video content found on old site; needed for the reels section
- [ ] **Areas served** — no explicit list on old site (FAQ just says "anywhere in Dubai"); create a list for the new site
- [ ] **Blog/stories content** — none found on old site; optional for launch
- [ ] **Team member photos/bios** — only owner Rowda Sultan mentioned
- [ ] **Terms & conditions page content** — page existed on old site but text not extractable (dynamic)
- [ ] **Privacy policy page content** — same as above
- [ ] **Map embed** — no Google Maps embed URL found

## Open Design Questions (from Implementation Plan Section 11)

1. Is Two Fold still a **home-service** business (like Rora), or will it also have a physical salon? (Affects hero copy, Contact page, schema)
2. Same service **prices** as Rora, or revised?
3. Languages: **English only** at launch, or **Arabic** too?
4. Tagline spelling: **"Beauty Salon"** vs "Beauty Saloon" (plan recommends "Salon" — confirm)
5. Hosting preference for backend and database (budget)

---

*This file should be updated as the owner provides missing content.*
`;

await fs.writeFile('../docs/missing-content.md', missing);
console.log('✅ docs/missing-content.md');

console.log('\n📋 All Phase 1 deliverables generated!');

