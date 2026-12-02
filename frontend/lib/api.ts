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
  process.env.NEXT_PUBLIC_API_URL || "https://planetary-brown-rhinoceros-15.hostingersite.com/api/v1";

// ─── Generic Fetch Helper with ISR & Fallback ───────────────────────────
async function fetchWithFallback<T>(
  endpoint: string,
  fallbackFn: () => T,
  revalidateSeconds = 60
): Promise<T> {
  // Only skip remote fetch during Vercel static build prerendering on the server.
  // In the browser, always fetch live data from the production API.
  const isServer = typeof window === "undefined";
  if (isServer && process.env.VERCEL) {
    return fallbackFn();
  }

  try {
    const fetchOptions: RequestInit & { next?: { revalidate: number } } = isServer
      ? {
        next: { revalidate: revalidateSeconds },
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(5000),
      }
      : {
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
      };

    const res = await fetch(`${API_BASE}${endpoint}`, fetchOptions);

    if (!res.ok) {
      console.warn(`[API] Endpoint ${endpoint} returned ${res.status}, using fallback.`);
      return fallbackFn();
    }

    const json = await res.json();
    if (json.success && json.data) {
      // If the API returns an empty array, gracefully fall back to rich local data
      if (Array.isArray(json.data) && json.data.length === 0) {
        return fallbackFn();
      }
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
  videoUrl?: string;
  views: string;
  category?: string;
}

export async function getApiReels(): Promise<Reel[]> {
  const localReels: Reel[] = [
    {
      id: 1,
      title: "Vanity Bridal Glam",
      caption: "",
      posterUrl: "",
      videoUrl: "/media/reels/reel-1.mp4",
      views: "",
      category: "Bridal",
    },
    {
      id: 2,
      title: "Penthouse Bridal Reveal",
      caption: "",
      posterUrl: "",
      videoUrl: "/media/reels/reel-2.mp4",
      views: "",
      category: "Bridal",
    },
    {
      id: 3,
      title: "Signature Glam Artistry",
      caption: "",
      posterUrl: "",
      videoUrl: "/media/reels/reel-3.mp4",
      views: "",
      category: "Makeup",
    },
    {
      id: 4,
      title: "Evening Gown Radiance",
      caption: "",
      posterUrl: "",
      videoUrl: "/media/reels/reel-4.mp4",
      views: "",
      category: "Glam",
    },
  ];

  return fetchWithFallback<Reel[]>("/reels", () => localReels);
}

// ─── 5. Gallery ─────────────────────────────────────────────────────────
export async function getApiGallery(): Promise<PortfolioItem[]> {
  const items = await fetchWithFallback<PortfolioItem[]>("/gallery", getLocalPortfolio);
  return (items || []).filter((item) => {
    const text = `${item.title || ""} ${item.caption || ""} ${item.image || ""}`.toLowerCase();
    return (
      !text.includes("rowda") &&
      !text.includes("sultan") &&
      !text.includes("rora") &&
      !text.includes("owner_rowda")
    );
  });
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
      whatsappLink: `https://wa.me/971527605106?text=${waText}`,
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

