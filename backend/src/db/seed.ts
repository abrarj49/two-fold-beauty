import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import { db } from "./index.js";
import { initDatabase } from "./migrate.js";
import { config } from "../config/index.js";
import {
  admins,
  categories,
  services,
  packages,
  testimonials,
  galleryItems,
  reels,
  settings,
  media,
} from "./schema.js";

async function seed() {
  console.log("🌱 Starting Two Fold Beauty Database Seeding...");

  // 1. Initialize tables
  initDatabase();

  const now = new Date().toISOString();

  // 2. Read scraped twofold dataset
  const dataPath = path.resolve("../scraper/output/data.twofold.json");
  if (!fs.existsSync(dataPath)) {
    throw new Error(`Data file not found at ${dataPath}`);
  }
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

  // 3. Seed Default Admin User
  const existingAdmin = await db.query.admins.findFirst();
  if (!existingAdmin) {
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(config.adminSeedPassword, salt);

    await db.insert(admins).values({
      email: config.adminSeedEmail,
      passwordHash,
      role: "owner",
      createdAt: now,
      updatedAt: now,
    });
    console.log(`✓ Seeded Admin User: ${config.adminSeedEmail}`);
  }

  // 4. Seed Settings Singleton
  const existingSettings = await db.query.settings.findFirst();
  if (!existingSettings) {
    await db.insert(settings).values({
      brand: {
        name: "Two Fold Beauty Salon",
        tagline: "Luxury Home Beauty Services",
        logoLight: "/brand/logo-white.svg",
        logoDark: "/brand/logo-horizontal.svg",
        favicon: "/brand/favicon.svg",
      },
      contact: {
        phone: "+971 50 508 8827",
        whatsapp: "https://wa.me/971505088827",
        email: "contact@twofoldbeauty.ae",
        address: "Mobile Concierge across Dubai, UAE",
      },
      socials: {
        instagram: "https://instagram.com/twofoldbeauty",
        facebook: "https://facebook.com/twofoldbeauty",
        tiktok: "https://tiktok.com/@twofoldbeauty",
      },
      areasServed: [
        "Palm Jumeirah",
        "Downtown Dubai",
        "Dubai Marina & JBR",
        "Emirates Hills",
        "Jumeirah",
        "DIFC",
        "Dubai Hills",
        "Arabian Ranches",
        "Business Bay",
      ],
      hero: {
        headlineLine1: "Two Fold",
        headlineLine2: "Beauty, folded into you.",
        subtext:
          "Luxury mobile bridal & party artistry, couture hair, henna, and hotel-spa pampering delivered directly to your home in Dubai.",
        image: "/media/luxury_bridal_makeup_application_hero.webp",
        ctaLabel: "Reserve Appointment",
        ctaLink: "/book",
      },
      marqueeWords: [
        "Bridal Artistry",
        "Party Makeup",
        "Hair Styling & Updos",
        "Intricate Henna",
        "Luxury Manicure & Pedicure",
        "Facial Glow Treatments",
        "Body Waxing",
        "Kids Pamper",
        "Mobile Hotel & Home Service",
      ],
      workingHours: "7 Days a Week · 9:00 AM – 9:00 PM (Flexible for events)",
      announcementBar: {
        text: "Complimentary bridal trial with all wedding collections",
        link: "/packages",
        isActive: true,
      },
      createdAt: now,
      updatedAt: now,
    });
    console.log("✓ Seeded Site Settings Singleton");
  }

  // 5. Seed Categories
  const existingCategories = await db.query.categories.findMany();
  const categoryIdMap = new Map<string, number>();

  if (existingCategories.length === 0) {
    for (const cat of data.categories) {
      const [inserted] = await db
        .insert(categories)
        .values({
          name: cat.name,
          slug: cat.slug,
          tagline: cat.tagline,
          description: cat.description,
          heroImage: cat.heroImage ? `/${cat.heroImage}` : null,
          coverImage: cat.coverImage ? `/${cat.coverImage}` : null,
          sortOrder: cat.order || 0,
          isActive: cat.isActive ? 1 : 0,
          seo: {
            title: `${cat.name} | Two Fold Beauty Salon Dubai`,
            description: cat.description,
          },
          createdAt: now,
          updatedAt: now,
        })
        .returning();

      categoryIdMap.set(cat.slug, inserted.id);
    }
    console.log(`✓ Seeded ${data.categories.length} Categories`);
  } else {
    existingCategories.forEach((c) => categoryIdMap.set(c.slug, c.id));
  }

  // 6. Seed Services
  const existingServices = await db.query.services.findMany();
  if (existingServices.length === 0) {
    for (const svc of data.services) {
      const catId = categoryIdMap.get(svc.categorySlug) || null;
      await db.insert(services).values({
        categoryId: catId,
        categorySlug: svc.categorySlug,
        name: svc.name,
        slug: svc.slug,
        shortDescription: svc.shortDescription,
        description: svc.description,
        duration: svc.duration || "1 - 2 Hours",
        priceFrom: svc.priceFrom || null,
        priceTo: svc.priceTo || null,
        currency: svc.currency || "AED",
        images: svc.images ? svc.images.map((img: string) => `/${img}`) : [],
        badge: svc.badge || null,
        features: svc.features || [],
        faqs: [],
        sortOrder: svc.order || 0,
        isActive: svc.isActive ? 1 : 0,
        seo: {
          title: `${svc.name} | Two Fold Beauty Salon Dubai`,
          description: svc.shortDescription || svc.description,
        },
        createdAt: now,
        updatedAt: now,
      });
    }
    console.log(`✓ Seeded ${data.services.length} Services`);
  }

  // 7. Seed Packages
  const existingPackages = await db.query.packages.findMany();
  if (existingPackages.length === 0) {
    for (const pkg of data.packages) {
      await db.insert(packages).values({
        name: pkg.name,
        slug: pkg.slug,
        description: `${pkg.name} luxury beauty collection for special celebrations.`,
        price: pkg.price,
        currency: pkg.currency || "AED",
        features: pkg.features || [],
        popular: pkg.popular ? 1 : 0,
        sortOrder: pkg.order || 0,
        isActive: pkg.isActive ? 1 : 0,
        createdAt: now,
        updatedAt: now,
      });
    }
    console.log(`✓ Seeded ${data.packages.length} Packages`);
  }

  // 8. Seed Testimonials
  const existingTestimonials = await db.query.testimonials.findMany();
  if (existingTestimonials.length === 0) {
    for (const t of data.testimonials) {
      await db.insert(testimonials).values({
        name: t.name,
        service: t.service,
        text: t.text,
        rating: t.rating || 5,
        image: t.image ? `/${t.image}` : null,
        sortOrder: 0,
        isActive: 1,
        createdAt: now,
        updatedAt: now,
      });
    }
    console.log(`✓ Seeded ${data.testimonials.length} Testimonials`);
  }

  // 9. Seed Gallery / Portfolio
  const existingGallery = await db.query.galleryItems.findMany();
  if (existingGallery.length === 0) {
    for (const p of data.portfolio) {
      await db.insert(galleryItems).values({
        title: p.title,
        category: p.category,
        caption: p.caption,
        image: `/${p.image}`,
        sortOrder: parseInt(p.id, 10) || 0,
        isActive: 1,
        createdAt: now,
        updatedAt: now,
      });
    }
    console.log(`✓ Seeded ${data.portfolio.length} Gallery Portfolio Items`);
  }

  // 10. Seed Reels
  const existingReels = await db.query.reels.findMany();
  if (existingReels.length === 0) {
    const sampleReels = [
      {
        title: "Golden Hour Bridal Glam",
        caption: "Smokey eyes with champagne foil leaf finish for a Dubai desert sunset wedding.",
        posterUrl: "/media/glamorous_bridal_makeup_portfolio.webp",
        category: "Bridal",
        views: "18.4K",
      },
      {
        title: "Arabic Floral Henna Flow",
        caption: "Freehand floral wrist-to-fingertip intricate stain process.",
        posterUrl: "/media/arabic_bridal_henna_design.webp",
        category: "Henna",
        views: "24.2K",
      },
      {
        title: "Editorial Textured Updo",
        caption: "Securing pearl pins into romantic waves for the grand reception.",
        posterUrl: "/media/bridal_updo_hairstyle_portfolio.webp",
        category: "Hair",
        views: "12.8K",
      },
      {
        title: "Party Glow Transformation",
        caption: "Sculpted contours and glossy berry lip for an evening celebration at DIFC.",
        posterUrl: "/media/dramatic_party_makeup.webp",
        category: "Makeup",
        views: "31.5K",
      },
      {
        title: "Russian Gel Manicure Finish",
        caption: "Flawless cuticle cleanup and high-shine blush neutral polish.",
        posterUrl: "/media/nails_manicure_pedicure_hero.webp",
        category: "Nails",
        views: "9.6K",
      },
    ];

    for (let i = 0; i < sampleReels.length; i++) {
      const r = sampleReels[i];
      await db.insert(reels).values({
        title: r.title,
        caption: r.caption,
        posterUrl: r.posterUrl,
        category: r.category,
        views: r.views,
        placement: ["home", "reels"],
        sortOrder: i,
        isActive: 1,
        createdAt: now,
        updatedAt: now,
      });
    }
    console.log(`✓ Seeded ${sampleReels.length} Reels`);
  }

  console.log("\n🎉 Database Seeding Completed Successfully!\n");
}

seed().catch(console.error);

