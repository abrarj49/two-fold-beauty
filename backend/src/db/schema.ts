import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

// 1. Categories
export const categories = sqliteTable("categories", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  tagline: text("tagline"),
  description: text("description"),
  heroImage: text("hero_image"),
  coverImage: text("cover_image"),
  sortOrder: integer("sort_order").default(0).notNull(),
  isActive: integer("is_active").default(1).notNull(),
  seo: text("seo", { mode: "json" }),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

// 2. Services
export const services = sqliteTable("services", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  categoryId: integer("category_id").references(() => categories.id),
  categorySlug: text("category_slug"),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  shortDescription: text("short_description"),
  description: text("description"),
  duration: text("duration"),
  priceFrom: integer("price_from"),
  priceTo: integer("price_to"),
  currency: text("currency").default("AED").notNull(),
  images: text("images", { mode: "json" }),
  badge: text("badge"),
  features: text("features", { mode: "json" }),
  faqs: text("faqs", { mode: "json" }),
  sortOrder: integer("sort_order").default(0).notNull(),
  isActive: integer("is_active").default(1).notNull(),
  seo: text("seo", { mode: "json" }),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

// 3. Packages
export const packages = sqliteTable("packages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  price: integer("price").notNull(),
  currency: text("currency").default("AED").notNull(),
  features: text("features", { mode: "json" }),
  image: text("image"),
  popular: integer("popular").default(0).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  isActive: integer("is_active").default(1).notNull(),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

// 4. Reels
export const reels = sqliteTable("reels", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  caption: text("caption"),
  videoUrl: text("video_url"),
  posterUrl: text("poster_url").notNull(),
  instagramUrl: text("instagram_url"),
  views: text("views").default("12.4K"),
  category: text("category"),
  placement: text("placement", { mode: "json" }),
  sortOrder: integer("sort_order").default(0).notNull(),
  isActive: integer("is_active").default(1).notNull(),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

// 5. Gallery Items
export const galleryItems = sqliteTable("gallery_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  category: text("category").notNull(),
  caption: text("caption"),
  image: text("image").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  isActive: integer("is_active").default(1).notNull(),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

// 6. Testimonials
export const testimonials = sqliteTable("testimonials", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  service: text("service"),
  text: text("text").notNull(),
  rating: integer("rating").default(5).notNull(),
  image: text("image"),
  sortOrder: integer("sort_order").default(0).notNull(),
  isActive: integer("is_active").default(1).notNull(),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

// 7. Posts / Blog Stories
export const posts = sqliteTable("posts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt"),
  cover: text("cover"),
  content: text("content"),
  tags: text("tags", { mode: "json" }),
  publishedAt: text("published_at"),
  isPublished: integer("is_published").default(0).notNull(),
  seo: text("seo", { mode: "json" }),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

// 8. Bookings
export const bookings = sqliteTable("bookings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  serviceIds: text("service_ids", { mode: "json" }),
  package: text("package"),
  date: text("date").notNull(),
  time: text("time").notNull(),
  area: text("area").notNull(),
  address: text("address").notNull(),
  notes: text("notes"),
  status: text("status").default("new").notNull(), // 'new' | 'contacted' | 'confirmed' | 'done' | 'cancelled'
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

// 9. Contact Messages
export const contactMessages = sqliteTable("contact_messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  service: text("service"),
  message: text("message").notNull(),
  isRead: integer("is_read").default(0).notNull(),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

// 10. Subscribers
export const subscribers = sqliteTable("subscribers", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

// 11. Settings (Singleton)
export const settings = sqliteTable("settings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  brand: text("brand", { mode: "json" }),
  contact: text("contact", { mode: "json" }),
  socials: text("socials", { mode: "json" }),
  areasServed: text("areas_served", { mode: "json" }),
  hero: text("hero", { mode: "json" }),
  marqueeWords: text("marquee_words", { mode: "json" }),
  workingHours: text("working_hours"),
  announcementBar: text("announcement_bar", { mode: "json" }),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

// 12. Admins
export const admins = sqliteTable("admins", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").default("owner").notNull(), // 'owner' | 'editor'
  lastLoginAt: text("last_login_at"),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

// 13. Media Library
export const media = sqliteTable("media", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  url: text("url").notNull(),
  publicId: text("public_id"),
  type: text("type").default("image").notNull(), // 'image' | 'video'
  width: integer("width"),
  height: integer("height"),
  alt: text("alt"),
  folder: text("folder").default("general"),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

