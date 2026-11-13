/**
 * Rora Beauty → Two Fold Beauty Salon — Site Scraper
 * 
 * Crawls https://rorabeauty.ae/ using Playwright (headless Chromium).
 * Captures all pages, text, images, videos, metadata, prices, services, etc.
 * 
 * Outputs:
 *   output/data.json          — structured data matching the DB schema
 *   output/site-dump.md       — human-readable full text per page
 *   output/media-manifest.json — maps original URLs → local paths
 *   output/media/             — downloaded images & videos
 * 
 * Usage:
 *   node scrape-rora.mjs
 */

import { chromium } from 'playwright';
import fs from 'fs/promises';
import path from 'path';
import { createHash } from 'crypto';
import { createWriteStream } from 'fs';
import { pipeline } from 'stream/promises';
import { Readable } from 'stream';

const BASE_URL = 'https://rorabeauty.ae';
const OUTPUT_DIR = path.resolve('output');
const MEDIA_DIR = path.join(OUTPUT_DIR, 'media');

// Track visited URLs to avoid duplicates
const visited = new Set();
const allPages = [];
const mediaManifest = {};
const downloadedHashes = new Set();

// ─── Helpers ───────────────────────────────────────────────────────────
function normalizeUrl(url) {
  try {
    const u = new URL(url, BASE_URL);
    // Only crawl same-origin pages
    if (u.origin !== new URL(BASE_URL).origin) return null;
    // Remove hash and trailing slash
    u.hash = '';
    let pathname = u.pathname.replace(/\/+$/, '') || '/';
    u.pathname = pathname;
    return u.href;
  } catch {
    return null;
  }
}

function slugFromUrl(url) {
  const u = new URL(url);
  const p = u.pathname.replace(/^\/|\/$/g, '');
  return p || 'home';
}

function sanitizeFilename(name) {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_').substring(0, 100);
}

async function downloadMedia(url, pageSlug) {
  if (!url || url.startsWith('data:')) return null;
  
  try {
    const fullUrl = new URL(url, BASE_URL).href;
    
    // Skip if already downloaded
    if (mediaManifest[fullUrl]) {
      mediaManifest[fullUrl].pagesUsedOn.push(pageSlug);
      return mediaManifest[fullUrl].localPath;
    }

    const response = await fetch(fullUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
      signal: AbortSignal.timeout(30000),
    });

    if (!response.ok) {
      console.log(`  ⚠ Failed to download: ${fullUrl} (${response.status})`);
      return null;
    }

    const buffer = Buffer.from(await response.arrayBuffer());
    
    // Hash for dedup
    const hash = createHash('md5').update(buffer).digest('hex');
    if (downloadedHashes.has(hash)) {
      // Find existing entry with this hash
      const existing = Object.values(mediaManifest).find(m => m.hash === hash);
      if (existing) {
        existing.pagesUsedOn.push(pageSlug);
        mediaManifest[fullUrl] = existing;
        return existing.localPath;
      }
    }
    downloadedHashes.add(hash);

    // Determine filename
    const urlPath = new URL(fullUrl).pathname;
    const ext = path.extname(urlPath) || guessExtension(response.headers.get('content-type'));
    const baseName = path.basename(urlPath, ext) || hash.substring(0, 8);
    const fileName = sanitizeFilename(baseName) + ext;

    const pageDir = path.join(MEDIA_DIR, sanitizeFilename(pageSlug));
    await fs.mkdir(pageDir, { recursive: true });

    const localPath = path.join(pageDir, fileName);
    await fs.writeFile(localPath, buffer);

    // Get dimensions for images
    let width = null, height = null;
    const contentType = response.headers.get('content-type') || '';
    
    const entry = {
      originalUrl: fullUrl,
      localPath: path.relative(OUTPUT_DIR, localPath).replace(/\\/g, '/'),
      hash,
      contentType,
      size: buffer.length,
      width,
      height,
      pagesUsedOn: [pageSlug],
    };

    mediaManifest[fullUrl] = entry;
    return entry.localPath;
  } catch (err) {
    console.log(`  ⚠ Download error for ${url}: ${err.message}`);
    return null;
  }
}

function guessExtension(contentType) {
  if (!contentType) return '.bin';
  if (contentType.includes('jpeg') || contentType.includes('jpg')) return '.jpg';
  if (contentType.includes('png')) return '.png';
  if (contentType.includes('webp')) return '.webp';
  if (contentType.includes('avif')) return '.avif';
  if (contentType.includes('svg')) return '.svg';
  if (contentType.includes('gif')) return '.gif';
  if (contentType.includes('mp4')) return '.mp4';
  if (contentType.includes('webm')) return '.webm';
  return '.bin';
}

// ─── Page Scraper ──────────────────────────────────────────────────────
async function scrapePage(page, url) {
  const slug = slugFromUrl(url);
  console.log(`\n📄 Scraping: ${url} (slug: ${slug})`);

  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  } catch (err) {
    console.log(`  ⚠ Navigation timeout/error for ${url}: ${err.message}`);
    try {
      await page.waitForTimeout(5000);
    } catch { }
  }

  // Auto-scroll to trigger lazy loading
  await autoScroll(page);
  await page.waitForTimeout(2000);

  // Extract page data
  const pageData = await page.evaluate(() => {
    // Helper to get text content cleanly
    const getText = (selector) => {
      const el = document.querySelector(selector);
      return el ? el.textContent.trim() : null;
    };

    const getAll = (selector) => {
      return [...document.querySelectorAll(selector)].map(el => el.textContent.trim()).filter(Boolean);
    };

    // Title and meta
    const title = document.title;
    const metaDesc = document.querySelector('meta[name="description"]')?.content || null;
    const ogTitle = document.querySelector('meta[property="og:title"]')?.content || null;
    const ogDesc = document.querySelector('meta[property="og:description"]')?.content || null;
    const ogImage = document.querySelector('meta[property="og:image"]')?.content || null;
    const canonical = document.querySelector('link[rel="canonical"]')?.href || null;

    // Headings
    const headings = {};
    for (const level of ['h1', 'h2', 'h3', 'h4']) {
      const found = getAll(level);
      if (found.length) headings[level] = found;
    }

    // All text blocks (paragraphs, list items, spans with substantial text)
    const textBlocks = [];
    const textElements = document.querySelectorAll('p, li, blockquote, .description, [class*="text"], [class*="desc"], [class*="content"]');
    textElements.forEach(el => {
      const text = el.textContent.trim();
      if (text.length > 10 && !textBlocks.includes(text)) {
        textBlocks.push(text);
      }
    });

    // Images
    const images = [];
    document.querySelectorAll('img').forEach(img => {
      const src = img.src || img.dataset.src || img.getAttribute('data-lazy-src');
      if (!src) return;
      // Get largest srcset
      let srcsetLargest = null;
      if (img.srcset) {
        const parts = img.srcset.split(',').map(s => s.trim());
        srcsetLargest = parts[parts.length - 1]?.split(' ')[0];
      }
      images.push({
        src: srcsetLargest || src,
        alt: img.alt || null,
        width: img.naturalWidth || img.width || null,
        height: img.naturalHeight || img.height || null,
      });
    });

    // Background images
    document.querySelectorAll('[style*="background"]').forEach(el => {
      const style = el.getAttribute('style') || '';
      const match = style.match(/url\(['"]?([^'")\s]+)['"]?\)/);
      if (match) {
        images.push({ src: match[1], alt: 'background-image', width: null, height: null });
      }
    });

    // Videos
    const videos = [];
    document.querySelectorAll('video source, video[src]').forEach(v => {
      const src = v.src || v.getAttribute('src');
      if (src) videos.push({ src, type: v.type || null });
    });
    document.querySelectorAll('iframe[src*="youtube"], iframe[src*="instagram"]').forEach(iframe => {
      videos.push({ src: iframe.src, type: 'iframe' });
    });

    // Links
    const links = [];
    document.querySelectorAll('a[href]').forEach(a => {
      links.push({ href: a.href, text: a.textContent.trim() });
    });

    // Phone/email/WhatsApp
    const contactInfo = {};
    document.querySelectorAll('a[href^="tel:"]').forEach(a => {
      contactInfo.phone = a.href.replace('tel:', '');
    });
    document.querySelectorAll('a[href^="mailto:"]').forEach(a => {
      contactInfo.email = a.href.replace('mailto:', '');
    });
    document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"]').forEach(a => {
      contactInfo.whatsapp = a.href;
    });

    // Social links
    const socials = {};
    document.querySelectorAll('a[href*="instagram"]').forEach(a => socials.instagram = a.href);
    document.querySelectorAll('a[href*="facebook"]').forEach(a => socials.facebook = a.href);
    document.querySelectorAll('a[href*="tiktok"]').forEach(a => socials.tiktok = a.href);
    document.querySelectorAll('a[href*="youtube"]').forEach(a => socials.youtube = a.href);
    document.querySelectorAll('a[href*="snapchat"]').forEach(a => socials.snapchat = a.href);

    // JSON-LD
    const jsonLd = [];
    document.querySelectorAll('script[type="application/ld+json"]').forEach(s => {
      try {
        jsonLd.push(JSON.parse(s.textContent));
      } catch { }
    });

    // Map embeds
    const maps = [];
    document.querySelectorAll('iframe[src*="google.com/maps"], iframe[src*="maps.google"]').forEach(iframe => {
      maps.push(iframe.src);
    });

    // Prices
    const prices = [];
    const priceRegex = /AED\s*[\d,.]+|[\d,.]+\s*AED/gi;
    document.body.innerText.match(priceRegex)?.forEach(p => {
      if (!prices.includes(p)) prices.push(p);
    });

    // Testimonials
    const testimonials = [];
    document.querySelectorAll('[class*="testimonial"], [class*="review"], [class*="feedback"], .swiper-slide').forEach(el => {
      const text = el.querySelector('p, [class*="text"], [class*="quote"], blockquote')?.textContent?.trim();
      const name = el.querySelector('[class*="name"], [class*="author"], strong, h4, h5')?.textContent?.trim();
      const rating = el.querySelectorAll('[class*="star"], .fa-star, svg').length || null;
      if (text && text.length > 20) {
        testimonials.push({ name, text, rating });
      }
    });

    // FAQs
    const faqs = [];
    document.querySelectorAll('[class*="faq"], [class*="accordion"], details').forEach(el => {
      const q = el.querySelector('[class*="question"], summary, h3, h4, button')?.textContent?.trim();
      const a = el.querySelector('[class*="answer"], [class*="content"], p, .panel')?.textContent?.trim();
      if (q && a) faqs.push({ q, a });
    });

    // Working hours
    const workingHours = [];
    const body = document.body.innerText;
    const hoursMatch = body.match(/(monday|tuesday|wednesday|thursday|friday|saturday|sunday|daily|everyday|sat|sun|mon|tue|wed|thu|fri)[\s:–-]+\d{1,2}[:.]\d{2}\s*(am|pm|AM|PM)?\s*[-–to]+\s*\d{1,2}[:.]\d{2}\s*(am|pm|AM|PM)?/gi);
    if (hoursMatch) workingHours.push(...hoursMatch);

    // Service cards/items (try common patterns)
    const serviceItems = [];
    document.querySelectorAll('[class*="service"], [class*="pricing"], [class*="menu-item"], .elementor-price-list, [class*="treatment"]').forEach(el => {
      const name = el.querySelector('h2, h3, h4, h5, [class*="title"], [class*="name"]')?.textContent?.trim();
      const desc = el.querySelector('p, [class*="desc"], [class*="text"]')?.textContent?.trim();
      const price = el.querySelector('[class*="price"], [class*="amount"]')?.textContent?.trim();
      const duration = el.querySelector('[class*="duration"], [class*="time"]')?.textContent?.trim();
      const img = el.querySelector('img')?.src;
      if (name) {
        serviceItems.push({ name, desc, price, duration, img });
      }
    });

    return {
      title, metaDesc, ogTitle, ogDesc, ogImage, canonical,
      headings, textBlocks, images, videos, links,
      contactInfo, socials, jsonLd, maps, prices,
      testimonials, faqs, workingHours, serviceItems,
      fullText: document.body.innerText.substring(0, 50000),
    };
  });

  // Download images
  console.log(`  📸 Found ${pageData.images.length} images, downloading...`);
  for (const img of pageData.images) {
    const localPath = await downloadMedia(img.src, slug);
    img.localPath = localPath;
  }

  // Download videos
  for (const vid of pageData.videos) {
    if (vid.type !== 'iframe') {
      const localPath = await downloadMedia(vid.src, slug);
      vid.localPath = localPath;
    }
  }

  // Download OG image
  if (pageData.ogImage) {
    await downloadMedia(pageData.ogImage, slug);
  }

  // Collect internal links for crawling
  const internalLinks = pageData.links
    .map(l => normalizeUrl(l.href))
    .filter(Boolean)
    .filter(u => !visited.has(u));

  return { url, slug, ...pageData, internalLinks };
}

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 400;
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;
        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          resolve();
        }
      }, 200);
      // Safety timeout
      setTimeout(() => { clearInterval(timer); resolve(); }, 30000);
    });
    // Scroll back to top
    window.scrollTo(0, 0);
  });
}

// ─── Structure Extractor ───────────────────────────────────────────────
function extractStructuredData(allPages) {
  const data = {
    brand: {
      name: 'Rora Beauty',
      newName: 'Two Fold Beauty Salon',
    },
    contact: {},
    socials: {},
    categories: [],
    services: [],
    packages: [],
    testimonials: [],
    reels: [],
    gallery: [],
    settings: {},
  };

  // Merge contact/social info from all pages
  for (const page of allPages) {
    if (page.contactInfo) {
      Object.assign(data.contact, page.contactInfo);
    }
    if (page.socials) {
      Object.assign(data.socials, page.socials);
    }
    if (page.workingHours?.length) {
      data.settings.workingHours = page.workingHours;
    }
    if (page.maps?.length) {
      data.settings.mapEmbed = page.maps[0];
    }
  }

  // Extract categories from service/category pages
  const categoryPages = allPages.filter(p =>
    p.url.includes('/service') || p.url.includes('/category') || 
    p.url.includes('/makeup') || p.url.includes('/hair') ||
    p.url.includes('/facial') || p.url.includes('/waxing') ||
    p.url.includes('/manicure') || p.url.includes('/pedicure') ||
    p.url.includes('/kids') || p.url.includes('/package') ||
    p.url.includes('/henna') || p.url.includes('/bridal')
  );

  // Collect unique categories
  const categoryMap = new Map();
  let catOrder = 0;

  for (const page of allPages) {
    // Look at service items found on each page
    if (page.serviceItems?.length) {
      const catSlug = page.slug;
      const catName = page.headings?.h1?.[0] || page.title?.split('|')[0]?.trim() || catSlug;

      if (!categoryMap.has(catSlug)) {
        categoryMap.set(catSlug, {
          name: catName,
          slug: catSlug,
          description: page.textBlocks?.[0] || null,
          heroImage: page.images?.[0]?.localPath || null,
          order: catOrder++,
          isActive: true,
          services: [],
        });
      }

      const cat = categoryMap.get(catSlug);
      let svcOrder = 0;
      for (const svc of page.serviceItems) {
        // Parse price
        let priceFrom = null;
        if (svc.price) {
          const match = svc.price.match(/[\d,.]+/);
          if (match) priceFrom = parseFloat(match[0].replace(',', ''));
        }

        cat.services.push({
          name: svc.name,
          slug: svc.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, ''),
          shortDescription: svc.desc || null,
          description: svc.desc || null,
          duration: svc.duration || null,
          priceFrom,
          priceTo: null,
          currency: 'AED',
          images: svc.img ? [svc.img] : [],
          badge: null,
          includes: [],
          faqs: page.faqs || [],
          order: svcOrder++,
          isActive: true,
        });
      }
    }
  }

  // Convert to arrays
  data.categories = [...categoryMap.values()].map(cat => {
    data.services.push(...cat.services.map(s => ({
      ...s,
      categorySlug: cat.slug,
      categoryName: cat.name,
    })));
    const { services, ...catData } = cat;
    return catData;
  });

  // Merge testimonials from all pages
  const testSet = new Set();
  for (const page of allPages) {
    for (const t of (page.testimonials || [])) {
      const key = t.text?.substring(0, 50);
      if (key && !testSet.has(key)) {
        testSet.add(key);
        data.testimonials.push(t);
      }
    }
  }

  // Extract gallery images (from gallery page or large images across pages)
  const galleryPage = allPages.find(p => p.url.includes('gallery') || p.url.includes('portfolio'));
  if (galleryPage) {
    data.gallery = galleryPage.images
      .filter(img => img.localPath)
      .map((img, i) => ({
        image: img.localPath,
        alt: img.alt || null,
        order: i,
        isActive: true,
      }));
  }

  // Extract reels (video content)
  for (const page of allPages) {
    for (const vid of (page.videos || [])) {
      if (vid.localPath || vid.src?.includes('instagram') || vid.src?.includes('reel')) {
        data.reels.push({
          title: null,
          caption: null,
          videoUrl: vid.localPath || vid.src,
          posterUrl: null,
          instagramUrl: vid.src?.includes('instagram') ? vid.src : null,
          isActive: true,
        });
      }
    }
  }

  return data;
}

// ─── Brand Replacement ─────────────────────────────────────────────────
function replaceBrand(data) {
  const json = JSON.stringify(data);
  const replaced = json
    .replace(/Rora Beauty Salon/gi, 'Two Fold Beauty Salon')
    .replace(/Rora Beauty/gi, 'Two Fold Beauty Salon')
    .replace(/RoraBeauty/gi, 'TwoFoldBeauty')
    .replace(/rora beauty/gi, 'Two Fold Beauty Salon')
    .replace(/\bRora\b/g, 'Two Fold')
    .replace(/\brora\b/g, 'two fold')
    .replace(/rorabeauty\.ae/gi, 'twofoldbeauty.ae');
  return JSON.parse(replaced);
}

// ─── Site Dump Generator ───────────────────────────────────────────────
function generateSiteDump(allPages) {
  let md = '# Rora Beauty — Full Site Dump\n\n';
  md += `> Scraped on ${new Date().toISOString()}\n`;
  md += `> Total pages: ${allPages.length}\n\n`;
  md += '---\n\n';

  for (const page of allPages) {
    md += `## ${page.title || page.url}\n`;
    md += `**URL:** ${page.url}\n`;
    md += `**Slug:** ${page.slug}\n\n`;

    if (page.metaDesc) md += `**Meta Description:** ${page.metaDesc}\n\n`;

    if (page.headings) {
      for (const [level, texts] of Object.entries(page.headings)) {
        for (const text of texts) {
          md += `${'#'.repeat(parseInt(level[1]) + 1)} ${text}\n\n`;
        }
      }
    }

    if (page.textBlocks?.length) {
      md += '### Content\n\n';
      for (const block of page.textBlocks.slice(0, 50)) {
        md += `${block}\n\n`;
      }
    }

    if (page.serviceItems?.length) {
      md += '### Services Found\n\n';
      md += '| Name | Price | Duration | Description |\n';
      md += '|------|-------|----------|-------------|\n';
      for (const svc of page.serviceItems) {
        md += `| ${svc.name || '—'} | ${svc.price || '—'} | ${svc.duration || '—'} | ${(svc.desc || '—').substring(0, 80)} |\n`;
      }
      md += '\n';
    }

    if (page.images?.length) {
      md += `### Images (${page.images.length})\n\n`;
      for (const img of page.images.slice(0, 20)) {
        md += `- ${img.alt || 'no alt'}: ${img.src?.substring(0, 100)}${img.localPath ? ` → ${img.localPath}` : ''}\n`;
      }
      md += '\n';
    }

    if (page.testimonials?.length) {
      md += '### Testimonials\n\n';
      for (const t of page.testimonials) {
        md += `> "${t.text}" — **${t.name || 'Anonymous'}** ${t.rating ? `(${t.rating}★)` : ''}\n\n`;
      }
    }

    if (page.contactInfo && Object.keys(page.contactInfo).length) {
      md += '### Contact Info\n\n';
      for (const [k, v] of Object.entries(page.contactInfo)) {
        md += `- **${k}:** ${v}\n`;
      }
      md += '\n';
    }

    if (page.socials && Object.keys(page.socials).length) {
      md += '### Socials\n\n';
      for (const [k, v] of Object.entries(page.socials)) {
        md += `- **${k}:** ${v}\n`;
      }
      md += '\n';
    }

    if (page.faqs?.length) {
      md += '### FAQs\n\n';
      for (const faq of page.faqs) {
        md += `**Q:** ${faq.q}\n**A:** ${faq.a}\n\n`;
      }
    }

    md += '---\n\n';
  }

  return md;
}

// ─── Content Inventory ─────────────────────────────────────────────────
function generateInventory(allPages, data, mediaManifest) {
  const totalImages = Object.keys(mediaManifest).length;
  const lowResImages = Object.values(mediaManifest).filter(m =>
    m.contentType?.includes('image') && m.width && m.width < 1200
  );
  const missingAlt = allPages.flatMap(p =>
    (p.images || []).filter(img => !img.alt || img.alt === 'background-image')
  );

  let md = '# Content Inventory — Rora Beauty → Two Fold Beauty Salon\n\n';
  md += `> Generated: ${new Date().toISOString()}\n\n`;

  md += '## Summary\n\n';
  md += `| Metric | Count |\n`;
  md += `|--------|-------|\n`;
  md += `| Pages scraped | ${allPages.length} |\n`;
  md += `| Categories | ${data.categories.length} |\n`;
  md += `| Services | ${data.services.length} |\n`;
  md += `| Testimonials | ${data.testimonials.length} |\n`;
  md += `| Gallery items | ${data.gallery.length} |\n`;
  md += `| Reels/Videos | ${data.reels.length} |\n`;
  md += `| Total media downloaded | ${totalImages} |\n`;
  md += `| Low-res images (<1200px) | ${lowResImages.length} |\n`;
  md += `| Images missing alt text | ${missingAlt.length} |\n\n`;

  md += '## Categories & Services\n\n';
  for (const cat of data.categories) {
    const catServices = data.services.filter(s => s.categorySlug === cat.slug);
    md += `### ${cat.name} (${catServices.length} services)\n`;
    if (catServices.length) {
      md += '| Service | Price | Duration |\n';
      md += '|---------|-------|----------|\n';
      for (const svc of catServices) {
        md += `| ${svc.name} | ${svc.priceFrom ? `AED ${svc.priceFrom}` : 'TODO_CONTENT'} | ${svc.duration || 'TODO_CONTENT'} |\n`;
      }
    } else {
      md += '> ⚠ No services extracted for this category. TODO_CONTENT\n';
    }
    md += '\n';
  }

  if (lowResImages.length) {
    md += '## Low-Resolution Images (need replacement)\n\n';
    for (const img of lowResImages) {
      md += `- ${img.localPath} (${img.width}×${img.height})\n`;
    }
    md += '\n';
  }

  if (missingAlt.length) {
    md += '## Images Missing Alt Text\n\n';
    for (const img of missingAlt.slice(0, 50)) {
      md += `- ${img.src?.substring(0, 80)}\n`;
    }
    md += '\n';
  }

  md += '## Contact & Social Data\n\n';
  md += `- Phone: ${data.contact?.phone || 'TODO_CONTENT'}\n`;
  md += `- Email: ${data.contact?.email || 'TODO_CONTENT'}\n`;
  md += `- WhatsApp: ${data.contact?.whatsapp || 'TODO_CONTENT'}\n`;
  md += `- Instagram: ${data.socials?.instagram || 'TODO_CONTENT'}\n`;
  md += `- Facebook: ${data.socials?.facebook || 'TODO_CONTENT'}\n`;
  md += `- TikTok: ${data.socials?.tiktok || 'TODO_CONTENT'}\n\n`;

  md += '## Missing Content\n\n';
  md += 'Items marked TODO_CONTENT above require owner input.\n\n';
  
  // Check for content gaps
  const gaps = [];
  if (data.services.some(s => !s.priceFrom)) gaps.push('Some services missing prices');
  if (data.services.some(s => !s.duration)) gaps.push('Some services missing duration');
  if (data.services.some(s => !s.description)) gaps.push('Some services missing description');
  if (!data.contact?.phone) gaps.push('Phone number not found');
  if (!data.contact?.email) gaps.push('Email not found');
  if (data.testimonials.length === 0) gaps.push('No testimonials extracted');
  if (data.gallery.length === 0) gaps.push('No gallery images extracted');
  if (data.reels.length === 0) gaps.push('No reels/videos extracted');

  if (gaps.length) {
    md += '### Content Gaps\n\n';
    for (const gap of gaps) {
      md += `- ⚠ ${gap}\n`;
    }
  }

  return md;
}

// ─── Missing Content Doc ───────────────────────────────────────────────
function generateMissingContent(data) {
  let md = '# Missing Content — Two Fold Beauty Salon\n\n';
  md += '> Items below need owner input or were not found on the live site.\n\n';

  const missing = [];

  for (const svc of data.services) {
    if (!svc.priceFrom) missing.push(`Service "${svc.name}" — price missing`);
    if (!svc.duration) missing.push(`Service "${svc.name}" — duration missing`);
    if (!svc.description) missing.push(`Service "${svc.name}" — description missing`);
    if (!svc.images?.length) missing.push(`Service "${svc.name}" — no images`);
  }

  if (!data.contact?.phone) missing.push('Brand phone number');
  if (!data.contact?.email) missing.push('Brand email address');
  if (!data.contact?.whatsapp) missing.push('WhatsApp number');
  if (!data.socials?.instagram) missing.push('Instagram URL');
  if (data.testimonials.length === 0) missing.push('Testimonials (none scraped)');
  if (data.reels.length === 0) missing.push('Reels / videos for the reels section');

  missing.push('New domain name for Two Fold Beauty Salon');
  missing.push('Logo vector file (.ai/.svg) — for crisp rendering');
  missing.push('Updated WhatsApp/phone/email if different from Rora');
  missing.push('Updated service prices if different from Rora');
  missing.push('About page — brand story text (currently using Rora text, needs review)');

  if (missing.length) {
    for (const item of missing) {
      md += `- [ ] ${item}\n`;
    }
  } else {
    md += 'No missing content detected!\n';
  }

  return md;
}

// ─── Main ──────────────────────────────────────────────────────────────
async function main() {
  console.log('🚀 Rora Beauty Scraper — Starting...\n');

  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    viewport: { width: 1440, height: 900 },
  });

  const page = await context.newPage();

  // ── Step 1: Check robots.txt / sitemap ───
  console.log('🤖 Checking robots.txt and sitemap...');
  try {
    const robotsResponse = await page.goto(`${BASE_URL}/robots.txt`, { timeout: 15000 });
    if (robotsResponse?.ok()) {
      const robotsTxt = await page.evaluate(() => document.body.innerText);
      console.log('  robots.txt found:\n', robotsTxt.substring(0, 500));
      
      // Extract sitemap URL
      const sitemapMatch = robotsTxt.match(/Sitemap:\s*(.+)/i);
      if (sitemapMatch) {
        console.log(`  Sitemap URL: ${sitemapMatch[1]}`);
        try {
          await page.goto(sitemapMatch[1].trim(), { timeout: 15000 });
          const sitemapContent = await page.evaluate(() => document.body.innerText);
          const sitemapUrls = sitemapContent.match(/https?:\/\/[^\s<]+/g) || [];
          console.log(`  Found ${sitemapUrls.length} URLs in sitemap`);
          for (const u of sitemapUrls) {
            const normalized = normalizeUrl(u);
            if (normalized) visited.delete(normalized); // Ensure we visit them
          }
        } catch { }
      }
    }
  } catch (e) {
    console.log('  No robots.txt found');
  }

  // ── Step 2: Start crawling from home page ───
  const urlQueue = [BASE_URL];
  const maxPages = 100; // Safety limit

  // Also add known page patterns
  const knownPaths = [
    '/', '/about', '/about-us', '/contact', '/contact-us',
    '/services', '/gallery', '/portfolio', '/blog', '/booking', '/book',
    '/privacy-policy', '/terms', '/terms-and-conditions',
    '/makeup', '/hair', '/henna', '/hair-henna', '/manicure', '/pedicure',
    '/manicure-pedicure', '/waxing', '/threading', '/waxing-threading',
    '/facial', '/facials', '/kids', '/packages', '/bridal',
  ];
  for (const p of knownPaths) {
    const u = normalizeUrl(BASE_URL + p);
    if (u) urlQueue.push(u);
  }

  while (urlQueue.length > 0 && allPages.length < maxPages) {
    const url = urlQueue.shift();
    const normalized = normalizeUrl(url);
    if (!normalized || visited.has(normalized)) continue;

    // Skip non-page resources
    if (/\.(pdf|zip|jpg|jpeg|png|gif|svg|webp|mp4|css|js|woff|woff2|ico)$/i.test(normalized)) continue;

    visited.add(normalized);

    try {
      const pageData = await scrapePage(page, normalized);
      allPages.push(pageData);

      // Add discovered internal links to queue
      for (const link of pageData.internalLinks || []) {
        if (!visited.has(link)) {
          urlQueue.push(link);
        }
      }
    } catch (err) {
      console.error(`  ❌ Error scraping ${normalized}: ${err.message}`);
    }
  }

  await browser.close();

  console.log(`\n\n✅ Scraping complete. ${allPages.length} pages scraped.\n`);

  // ── Step 3: Structure data ───
  console.log('📊 Structuring data...');
  const structuredData = extractStructuredData(allPages);

  // ── Step 4: Save outputs ───
  console.log('💾 Saving outputs...');

  // Raw page data
  await fs.writeFile(
    path.join(OUTPUT_DIR, 'data.json'),
    JSON.stringify(structuredData, null, 2)
  );
  console.log('  ✓ data.json');

  // Two Fold branded version
  const twoFoldData = replaceBrand(structuredData);
  await fs.writeFile(
    path.join(OUTPUT_DIR, 'data.twofold.json'),
    JSON.stringify(twoFoldData, null, 2)
  );
  console.log('  ✓ data.twofold.json');

  // Raw scraped pages (for debugging)
  await fs.writeFile(
    path.join(OUTPUT_DIR, 'pages-raw.json'),
    JSON.stringify(allPages, null, 2)
  );
  console.log('  ✓ pages-raw.json');

  // Site dump
  const siteDump = generateSiteDump(allPages);
  await fs.writeFile(path.join(OUTPUT_DIR, 'site-dump.md'), siteDump);
  console.log('  ✓ site-dump.md');

  // Media manifest
  await fs.writeFile(
    path.join(OUTPUT_DIR, 'media-manifest.json'),
    JSON.stringify(mediaManifest, null, 2)
  );
  console.log('  ✓ media-manifest.json');

  // Content inventory
  const inventory = generateInventory(allPages, structuredData, mediaManifest);
  await fs.writeFile(path.join(OUTPUT_DIR, 'content-inventory.md'), inventory);
  console.log('  ✓ content-inventory.md (also saved to docs/)');
  await fs.mkdir(path.resolve('../docs'), { recursive: true });
  await fs.writeFile(path.resolve('../docs/content-inventory.md'), inventory);

  // Missing content
  const missingContent = generateMissingContent(structuredData);
  await fs.writeFile(path.resolve('../docs/missing-content.md'), missingContent);
  console.log('  ✓ docs/missing-content.md');

  // ── Summary ───
  console.log('\n\n═══════════════════════════════════════════════════');
  console.log('  📋 SCRAPE SUMMARY');
  console.log('═══════════════════════════════════════════════════');
  console.log(`  Pages scraped:        ${allPages.length}`);
  console.log(`  Categories found:     ${structuredData.categories.length}`);
  console.log(`  Services found:       ${structuredData.services.length}`);
  console.log(`  Testimonials found:   ${structuredData.testimonials.length}`);
  console.log(`  Gallery items:        ${structuredData.gallery.length}`);
  console.log(`  Reels/Videos:         ${structuredData.reels.length}`);
  console.log(`  Media downloaded:     ${Object.keys(mediaManifest).length}`);
  console.log(`  Contact info:         ${JSON.stringify(structuredData.contact)}`);
  console.log('═══════════════════════════════════════════════════\n');
}

main().catch(console.error);

