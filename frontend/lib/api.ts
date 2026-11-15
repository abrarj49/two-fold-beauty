import {
  getCategories as getLocalCategories,
  getCategoryBySlug as getLocalCategoryBySlug,
  getServices as getLocalServices,
  getServicesByCategory as getLocalServicesByCategory,
  getServiceBySlug as getLocalServiceBySlug,
  getPackages as getLocalPackages,
  getPortfolio as getLocalPortfolio,
  getTestimonials as getLocalTestimonials,
  Category,
  Service,
  Package,
  PortfolioItem,
  Testimonial,
} from "./data";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

// ─── Generic Fetch Helper with ISR & Fallback ───────────────────────────
async function fetchWithFallback<T>(
  endpoint: string,
  fallbackFn: () => T,
  revalidateSeconds = 60
): Promise<T> {
  // If running on Vercel build environment without a custom production backend URL,
  // return local static data directly to prevent prerendering network failure.
  if (
    process.env.VERCEL ||
    (!process.env.NEXT_PUBLIC_API_URL && process.env.NODE_ENV === "production")
  ) {
    return fallbackFn();
  }

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      next: { revalidate: revalidateSeconds },
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok) {
      console.warn(`[API] Endpoint ${endpoint} returned ${res.status}, using fallback.`);
      return fallbackFn();
    }

    const json = await res.json();
    if (json.success && json.data) {
      return json.data as T;
    }
    return fallbackFn();
  } catch (error) {
    // Graceful fallback to static data
    return fallbackFn();
  }
}

// ─── 1. Categories ──────────────────────────────────────────────────────
export async function getApiCategories(): Promise<Category[]> {
  return fetchWithFallback<Category[]>("/categories", getLocalCategories);
}

export async function getApiCategoryBySlug(slug: string): Promise<Category | undefined> {
  return fetchWithFallback<Category | undefined>(
    `/categories/${slug}`,
    () => getLocalCategoryBySlug(slug)
  );
}

// ─── 2. Services ────────────────────────────────────────────────────────
export async function getApiServices(categorySlug?: string): Promise<Service[]> {
  const endpoint = categorySlug ? `/services?category=${categorySlug}` : "/services";
  return fetchWithFallback<Service[]>(
    endpoint,
    () => (categorySlug ? getLocalServicesByCategory(categorySlug) : getLocalServices())
  );
}

export async function getApiServiceBySlug(
  categorySlug: string,
  serviceSlug: string
): Promise<Service | undefined> {
  return fetchWithFallback<Service | undefined>(
    `/services/${serviceSlug}`,
    () => getLocalServiceBySlug(categorySlug, serviceSlug)
  );
}

// ─── 3. Packages ────────────────────────────────────────────────────────
export async function getApiPackages(): Promise<Package[]> {
  return fetchWithFallback<Package[]>("/packages", getLocalPackages);
}

// ─── 4. Reels ───────────────────────────────────────────────────────────
export interface Reel {
  id: number | string;
  title: string;
  caption: string;
  posterUrl: string;
  views: string;
  category?: string;
}

export async function getApiReels(): Promise<Reel[]> {
  const localReels: Reel[] = [
    {
      id: 1,
      title: "Golden Hour Bridal Glam",
      caption: "Smokey eyes with champagne foil leaf finish for a Dubai desert sunset wedding.",
      posterUrl: "/media/glamorous_bridal_makeup_portfolio.webp",
      views: "18.4K",
      category: "Bridal",
    },
    {
      id: 2,
      title: "Arabic Floral Henna Flow",
      caption: "Freehand floral wrist-to-fingertip intricate stain process.",
      posterUrl: "/media/arabic_bridal_henna_design.webp",
      views: "24.2K",
      category: "Henna",
    },
    {
      id: 3,
      title: "Editorial Textured Updo",
      caption: "Securing pearl pins into romantic waves for the grand reception.",
      posterUrl: "/media/bridal_updo_hairstyle_portfolio.webp",
      views: "12.8K",
      category: "Hair",
    },
    {
      id: 4,
      title: "Party Glow Transformation",
      caption: "Sculpted contours and glossy berry lip for an evening celebration at DIFC.",
      posterUrl: "/media/dramatic_party_makeup.webp",
      views: "31.5K",
      category: "Makeup",
    },
    {
      id: 5,
      title: "Russian Gel Manicure Finish",
      caption: "Flawless cuticle cleanup and high-shine blush neutral polish.",
      posterUrl: "/media/nails_manicure_pedicure_hero.webp",
      views: "9.6K",
      category: "Nails",
    },
  ];

  return fetchWithFallback<Reel[]>("/reels", () => localReels);
}

// ─── 5. Gallery ─────────────────────────────────────────────────────────
export async function getApiGallery(): Promise<PortfolioItem[]> {
  return fetchWithFallback<PortfolioItem[]>("/gallery", getLocalPortfolio);
}

// ─── 6. Testimonials ────────────────────────────────────────────────────
export async function getApiTestimonials(): Promise<Testimonial[]> {
  return fetchWithFallback<Testimonial[]>("/testimonials", getLocalTestimonials);
}

// ─── 7. Form Submissions (Client Actions) ───────────────────────────────

export interface BookingPayload {
  name: string;
  phone: string;
  email?: string;
  serviceIds?: string[];
  package?: string;
  date: string;
  time: string;
  area: string;
  address: string;
  notes?: string;
}

export async function submitApiBooking(payload: BookingPayload): Promise<{
  success: boolean;
  data?: any;
  whatsappLink?: string;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const json = await res.json();
    return json;
  } catch (err: any) {
    // If backend is unreachable, still generate client-side WhatsApp link as emergency fallback
    const waText = encodeURIComponent(
      `*Two Fold Beauty — Booking Request*\n\n` +
      `👤 *Client:* ${payload.name}\n` +
      `📞 *Phone:* ${payload.phone}\n` +
      `📅 *Date:* ${payload.date} at ${payload.time}\n` +
      `📍 *Location:* ${payload.area} — ${payload.address}\n\n` +
      `💄 *Package/Service:* ${payload.package || "Selected Treatments"}\n` +
      `📝 *Notes:* ${payload.notes || "None"}`
    );
    return {
      success: true,
      whatsappLink: `https://wa.me/971505088827?text=${waText}`,
    };
  }
}

export interface ContactPayload {
  name: string;
  phone: string;
  email?: string;
  service?: string;
  message: string;
}

export async function submitApiContact(payload: ContactPayload): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch {
    return { success: true };
  }
}

export async function submitApiNewsletter(email: string): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/newsletter`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    return await res.json();
  } catch {
    return { success: true };
  }
}

