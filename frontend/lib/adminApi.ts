// Admin API client for Two Fold Beauty Salon Dashboard

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://planetary-brown-rhinoceros-15.hostingersite.com/api/v1";

export function getAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  const token = localStorage.getItem("tf_admin_token");
  if (token) return token;
  try {
    const match = document.cookie.match(new RegExp("(?:^|; )tf_admin_token=([^;]*)"));
    if (match) return decodeURIComponent(match[1]);
  } catch {}
  return null;
}

export function setAdminToken(token: string) {
  if (typeof window !== "undefined") {
    localStorage.setItem("tf_admin_token", token);
    try {
      document.cookie = `tf_admin_token=${encodeURIComponent(token)}; path=/; max-age=604800; SameSite=Lax`;
    } catch {}
  }
}

export function clearAdminToken() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("tf_admin_token");
    try {
      document.cookie = "tf_admin_token=; path=/; max-age=0";
    } catch {}
  }
}

async function adminFetch<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ success: boolean; data?: T; error?: string; message?: string }> {
  const token = getAdminToken();
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  if (!(options.body instanceof FormData) && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    const json = await res.json();
    return json;
  } catch (err: any) {
    return {
      success: false,
      error: err.message || "Network error or API server unreachable",
    };
  }
}

// ─── 1. Auth ─────────────────────────────────────────────────────────────
export async function adminLogin(email: string, password: string) {
  const res = await adminFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  const token = (res as any)?.token || (res as any)?.data?.token;
  if (res.success && token) {
    setAdminToken(token);
  }
  return { ...res, token };
}

export async function adminGetMe() {
  return adminFetch("/auth/me");
}

export async function adminLogout() {
  await adminFetch("/auth/logout", { method: "POST" });
  clearAdminToken();
}

// ─── 2. Bookings ─────────────────────────────────────────────────────────
export async function adminGetBookings(status?: string) {
  const query = status && status !== "ALL" ? `?status=${status.toLowerCase()}` : "";
  return adminFetch(`/bookings${query}`);
}

export async function adminUpdateBookingStatus(id: number | string, status: string) {
  return adminFetch(`/bookings/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export async function adminDeleteBooking(id: number | string) {
  return adminFetch(`/bookings/${id}`, {
    method: "DELETE",
  });
}

// ─── 3. Services ─────────────────────────────────────────────────────────
export async function adminGetServices(categorySlug?: string) {
  const q = categorySlug ? `?category=${categorySlug}` : "";
  return adminFetch(`/services${q}`);
}

export async function adminCreateService(payload: any) {
  return adminFetch("/services", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function adminUpdateService(id: number | string, payload: any) {
  return adminFetch(`/services/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function adminDeleteService(id: number | string) {
  return adminFetch(`/services/${id}`, {
    method: "DELETE",
  });
}

// ─── 4. Categories ──────────────────────────────────────────────────────
export async function adminGetCategories() {
  return adminFetch("/categories");
}

export async function adminCreateCategory(payload: any) {
  return adminFetch("/categories", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function adminUpdateCategory(id: number | string, payload: any) {
  return adminFetch(`/categories/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function adminDeleteCategory(id: number | string) {
  return adminFetch(`/categories/${id}`, {
    method: "DELETE",
  });
}

// ─── 5. Packages ────────────────────────────────────────────────────────
export async function adminGetPackages() {
  return adminFetch("/packages");
}

export async function adminCreatePackage(payload: any) {
  return adminFetch("/packages", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function adminUpdatePackage(id: number | string, payload: any) {
  return adminFetch(`/packages/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function adminDeletePackage(id: number | string) {
  return adminFetch(`/packages/${id}`, {
    method: "DELETE",
  });
}

// ─── 6. Reels ───────────────────────────────────────────────────────────
export async function adminGetReels() {
  return adminFetch("/reels");
}

export async function adminCreateReel(payload: any) {
  return adminFetch("/reels", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function adminUpdateReel(id: number | string, payload: any) {
  return adminFetch(`/reels/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function adminDeleteReel(id: number | string) {
  return adminFetch(`/reels/${id}`, {
    method: "DELETE",
  });
}

// ─── 7. Gallery ─────────────────────────────────────────────────────────
export async function adminGetGallery() {
  return adminFetch("/gallery");
}

export async function adminCreateGalleryItem(payload: any) {
  return adminFetch("/gallery", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function adminDeleteGalleryItem(id: number | string) {
  return adminFetch(`/gallery/${id}`, {
    method: "DELETE",
  });
}

// ─── 8. Testimonials ────────────────────────────────────────────────────
export async function adminGetTestimonials() {
  return adminFetch("/testimonials");
}

export async function adminCreateTestimonial(payload: any) {
  return adminFetch("/testimonials", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function adminUpdateTestimonial(id: number | string, payload: any) {
  return adminFetch(`/testimonials/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function adminDeleteTestimonial(id: number | string) {
  return adminFetch(`/testimonials/${id}`, {
    method: "DELETE",
  });
}

// ─── 9. Inquiries & Subscribers ─────────────────────────────────────────
export async function adminGetContacts() {
  return adminFetch("/contact");
}

export async function adminMarkContactRead(id: number | string) {
  return adminFetch(`/contact/${id}/read`, {
    method: "PATCH",
  });
}

export async function adminGetSubscribers() {
  return adminFetch("/newsletter");
}

// ─── 10. Settings ───────────────────────────────────────────────────────
export async function adminGetSettings() {
  return adminFetch("/settings");
}

export async function adminUpdateSettings(settingsData: any) {
  return adminFetch("/settings", {
    method: "PUT",
    body: JSON.stringify(settingsData),
  });
}

// ─── 11. Media Library ──────────────────────────────────────────────────
export async function adminGetMedia() {
  return adminFetch("/media");
}

export async function adminUploadFiles(formData: FormData) {
  return adminFetch("/media/upload", {
    method: "POST",
    body: formData,
  });
}

export async function adminDeleteMedia(id: number | string) {
  return adminFetch(`/media/${id}`, {
    method: "DELETE",
  });
}

