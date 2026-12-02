/**
 * Utility to safely normalize image paths for Next.js Image component,
 * preventing double-slash "//media/..." errors that crash server rendering.
 */
export function toMediaUrl(
  src?: string | null,
  fallback = "/media/luxury_bridal_makeup_application_hero.webp"
): string {
  if (!src) return fallback;
  if (
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:") ||
    src.startsWith("blob:")
  ) {
    return src;
  }
  // Clean multiple leading slashes
  const clean = src.replace(/^\/+/, "");
  return `/${clean}`;
}

