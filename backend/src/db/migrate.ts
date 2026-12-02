import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { client } from "./index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function autoSeed() {
  try {
    const cwdSeedPath = path.resolve("./data/seed-data.json");
    const relSeedPath = path.resolve(__dirname, "../../data/seed-data.json");
    const seedPath = fs.existsSync(cwdSeedPath) ? cwdSeedPath : relSeedPath;
    if (!fs.existsSync(seedPath)) {
      console.log("No seed data found at", seedPath);
      return;
    }

    const data = JSON.parse(fs.readFileSync(seedPath, "utf8"));
    const now = new Date().toISOString();

    // 1. Seed Categories
    const categoryIdMap = new Map<string, number>();
    for (const cat of data.categories || []) {
      const res = await client.execute({
        sql: `INSERT INTO categories (name, slug, tagline, description, hero_image, cover_image, sort_order, is_active, seo, created_at, updated_at)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`,
        args: [
          cat.name,
          cat.slug,
          cat.tagline || "",
          cat.description || "",
          cat.heroImage ? `/${cat.heroImage}` : null,
          cat.coverImage ? `/${cat.coverImage}` : null,
          cat.order || 0,
          cat.isActive ? 1 : 0,
          JSON.stringify({ title: `${cat.name} | Two Fold Beauty`, description: cat.description }),
          now,
          now,
        ],
      });
      const newId = Number(res.rows[0]?.id);
      categoryIdMap.set(cat.slug, newId);
    }

    // 2. Seed Services
    for (const svc of data.services || []) {
      const catId = categoryIdMap.get(svc.categorySlug) || null;
      await client.execute({
        sql: `INSERT INTO services (category_id, category_slug, name, slug, short_description, description, duration, price_from, price_to, currency, images, badge, features, faqs, sort_order, is_active, seo, created_at, updated_at)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          catId,
          svc.categorySlug,
          svc.name,
          svc.slug,
          svc.shortDescription || "",
          svc.description || "",
          svc.duration || "1 - 2 Hours",
          svc.priceFrom || null,
          svc.priceTo || null,
          svc.currency || "AED",
          JSON.stringify(svc.images ? svc.images.map((img: string) => `/${img}`) : []),
          svc.badge || null,
          JSON.stringify(svc.features || []),
          JSON.stringify([]),
          svc.order || 0,
          svc.isActive ? 1 : 0,
          JSON.stringify({ title: `${svc.name} | Two Fold Beauty`, description: svc.shortDescription }),
          now,
          now,
        ],
      });
    }

    // 3. Seed Packages
    for (const pkg of data.packages || []) {
      await client.execute({
        sql: `INSERT INTO packages (name, slug, description, price, currency, features, popular, sort_order, is_active, created_at, updated_at)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          pkg.name,
          pkg.slug,
          `${pkg.name} luxury beauty collection for special celebrations.`,
          pkg.price,
          pkg.currency || "AED",
          JSON.stringify(pkg.features || []),
          pkg.popular ? 1 : 0,
          pkg.order || 0,
          pkg.isActive ? 1 : 0,
          now,
          now,
        ],
      });
    }

    // 4. Seed Testimonials
    for (const t of data.testimonials || []) {
      await client.execute({
        sql: `INSERT INTO testimonials (name, service, text, rating, image, sort_order, is_active, created_at, updated_at)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          t.name,
          t.service,
          t.text,
          t.rating || 5,
          t.image ? `/${t.image}` : null,
          0,
          1,
          now,
          now,
        ],
      });
    }

    // 5. Seed Gallery Portfolio Items
    for (const p of data.portfolio || []) {
      await client.execute({
        sql: `INSERT OR IGNORE INTO gallery_items (title, category, caption, image, sort_order, is_active, created_at, updated_at)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          p.title,
          p.category,
          p.caption || "",
          p.image ? (p.image.startsWith("/") ? p.image : `/${p.image}`) : "/media/glamorous_bridal_makeup_portfolio.webp",
          0,
          1,
          now,
          now,
        ],
      });
    }

    // 6. Seed Reels (only when empty so user edits/uploads are never overwritten)
    const reelsCountRes = await client.execute("SELECT COUNT(*) as cnt FROM reels");
    const reelsCount = Number(reelsCountRes.rows[0]?.cnt || 0);

    if (reelsCount === 0) {
      const defaultReels = [
        {
          title: "Vanity Bridal Glam",
          caption: "",
          posterUrl: "",
          videoUrl: "/media/reels/reel-1.mp4",
          views: "",
          category: "Bridal",
        },
        {
          title: "Penthouse Bridal Reveal",
          caption: "",
          posterUrl: "",
          videoUrl: "/media/reels/reel-2.mp4",
          views: "",
          category: "Bridal",
        },
        {
          title: "Signature Glam Artistry",
          caption: "",
          posterUrl: "",
          videoUrl: "/media/reels/reel-3.mp4",
          views: "",
          category: "Makeup",
        },
        {
          title: "Evening Gown Radiance",
          caption: "",
          posterUrl: "",
          videoUrl: "/media/reels/reel-4.mp4",
          views: "",
          category: "Glam",
        },
      ];

      for (let i = 0; i < defaultReels.length; i++) {
        const r = defaultReels[i];
        await client.execute({
          sql: `INSERT INTO reels (title, caption, poster_url, video_url, views, category, sort_order, is_active, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          args: [
            r.title,
            r.caption,
            r.posterUrl,
            r.videoUrl,
            r.views,
            r.category,
            i,
            1,
            now,
            now,
          ],
        });
      }
    }

    // 7. Seed Default Admin Owner
    await client.execute({
      sql: `INSERT OR IGNORE INTO admins (email, password_hash, role, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?)`,
      args: [
        "admin@twofoldbeauty.ae",
        "$2b$10$w0W86oPVD.o94JyNiG6n3O.bvx9GtxlohpdA9sT.yTVuf6wAgdUMS",
        "owner",
        now,
        now,
      ],
    });

    console.log("✓ Auto-seeded all categories, services, packages, testimonials, gallery, reels, and admin owner.");
  } catch (err) {
    console.warn("Auto-seed warning:", err);
  }
}

export async function initDatabase() {
  await client.executeMultiple(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      tagline TEXT,
      description TEXT,
      hero_image TEXT,
      cover_image TEXT,
      sort_order INTEGER DEFAULT 0 NOT NULL,
      is_active INTEGER DEFAULT 1 NOT NULL,
      seo TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_id INTEGER,
      category_slug TEXT,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      short_description TEXT,
      description TEXT,
      duration TEXT,
      price_from INTEGER,
      price_to INTEGER,
      currency TEXT DEFAULT 'AED' NOT NULL,
      images TEXT,
      badge TEXT,
      features TEXT,
      faqs TEXT,
      sort_order INTEGER DEFAULT 0 NOT NULL,
      is_active INTEGER DEFAULT 1 NOT NULL,
      seo TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (category_id) REFERENCES categories (id)
    );

    CREATE TABLE IF NOT EXISTS packages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      description TEXT,
      price INTEGER NOT NULL,
      currency TEXT DEFAULT 'AED' NOT NULL,
      features TEXT,
      image TEXT,
      popular INTEGER DEFAULT 0 NOT NULL,
      sort_order INTEGER DEFAULT 0 NOT NULL,
      is_active INTEGER DEFAULT 1 NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reels (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      caption TEXT,
      video_url TEXT,
      poster_url TEXT NOT NULL,
      instagram_url TEXT,
      views TEXT DEFAULT '12.4K',
      category TEXT,
      placement TEXT,
      sort_order INTEGER DEFAULT 0 NOT NULL,
      is_active INTEGER DEFAULT 1 NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS gallery_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      caption TEXT,
      image TEXT NOT NULL,
      sort_order INTEGER DEFAULT 0 NOT NULL,
      is_active INTEGER DEFAULT 1 NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      service TEXT,
      text TEXT NOT NULL,
      rating INTEGER DEFAULT 5 NOT NULL,
      image TEXT,
      sort_order INTEGER DEFAULT 0 NOT NULL,
      is_active INTEGER DEFAULT 1 NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      excerpt TEXT,
      cover TEXT,
      content TEXT,
      tags TEXT,
      published_at TEXT,
      is_published INTEGER DEFAULT 0 NOT NULL,
      seo TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      service_ids TEXT,
      package TEXT,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      area TEXT NOT NULL,
      address TEXT NOT NULL,
      notes TEXT,
      status TEXT DEFAULT 'new' NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      service TEXT,
      message TEXT NOT NULL,
      is_read INTEGER DEFAULT 0 NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      brand TEXT,
      contact TEXT,
      socials TEXT,
      areas_served TEXT,
      hero TEXT,
      marquee_words TEXT,
      working_hours TEXT,
      announcement_bar TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT DEFAULT 'owner' NOT NULL,
      last_login_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS media (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      url TEXT NOT NULL,
      public_id TEXT,
      type TEXT DEFAULT 'image' NOT NULL,
      width INTEGER,
      height INTEGER,
      alt TEXT,
      folder TEXT DEFAULT 'general',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    -- Indexes for performance
    CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);
    CREATE INDEX IF NOT EXISTS idx_services_slug ON services(slug);
    CREATE INDEX IF NOT EXISTS idx_services_category ON services(category_id);
    CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
    CREATE INDEX IF NOT EXISTS idx_posts_slug ON posts(slug);
  `);
  console.log("✓ SQLite database initialized with all tables & indexes.");

  // Check if categories table is empty and auto-seed
  try {
    const check = await client.execute("SELECT COUNT(*) as count FROM categories");
    const count = Number(check.rows[0]?.count || 0);
    if (count === 0) {
      await autoSeed();
    }

    // Ensure default admin owner exists
    const adminCheck = await client.execute("SELECT COUNT(*) as count FROM admins");
    if (Number(adminCheck.rows[0]?.count || 0) === 0) {
      const now = new Date().toISOString();
      await client.execute({
        sql: `INSERT OR IGNORE INTO admins (email, password_hash, role, created_at, updated_at)
              VALUES (?, ?, ?, ?, ?)`,
        args: [
          "admin@twofoldbeauty.ae",
          "$2b$10$w0W86oPVD.o94JyNiG6n3O.bvx9GtxlohpdA9sT.yTVuf6wAgdUMS",
          "owner",
          now,
          now,
        ],
      });
      console.log("✓ Seeded default admin owner: admin@twofoldbeauty.ae");
    }
  } catch (e) {
    console.warn("Could not check seed status:", e);
  }
}

