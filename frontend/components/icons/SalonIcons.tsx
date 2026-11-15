import React from "react";

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  className?: string;
  strokeWidth?: number;
}

/**
 * ─── BESPOKE ATELIER SALON ICON SUITE ───
 * Original, professional, handcrafted luxury beauty line-art icons.
 * Replaces generic tech/SaaS icons with haute beauty aesthetics.
 */

// 1. Haute Couture Lipstick
export function IconLipstick({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Base cylinder */}
      <rect x="7" y="12" width="10" height="9" rx="1.5" />
      {/* Mid collar ring */}
      <line x1="7" y1="15" x2="17" y2="15" />
      {/* Inner twist tube */}
      <path d="M9 12V9h6v3" />
      {/* Angled sculpted lipstick bullet */}
      <path d="M9 9l3-6h2v6" />
    </svg>
  );
}

// 2. Luxury Glass Lacquer / Nail Polish Bottle
export function IconNailPolish({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Tall sleek handle */}
      <rect x="10" y="2" width="4" height="7" rx="0.8" />
      {/* Brush collar */}
      <path d="M9 9h6v1.5H9z" />
      {/* Cube glass bottle with rounded edges */}
      <rect x="6" y="10.5" width="12" height="11" rx="2" />
      {/* Interior liquid fill level */}
      <path d="M8 15.5c1.5-.5 3 .5 4.5 0s2.5-.5 3.5 0" />
    </svg>
  );
}

// 3. Precision Japanese Salon Styling Shears
export function IconShears({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Top shear blade */}
      <path d="M6 6L18 18" />
      {/* Bottom shear blade */}
      <path d="M6 18L18 6" />
      {/* Finger loop left */}
      <circle cx="5" cy="5" r="2.5" />
      {/* Finger loop right */}
      <circle cx="5" cy="19" r="2.5" />
      {/* Pivot screw */}
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}

// 4. Eyelash & Haute Eye Contour
export function IconEyelash({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Upper arched eyelid contour */}
      <path d="M2 12c3.5-5 16.5-5 20 0" />
      {/* Radiating wispy flutter lashes */}
      <path d="M4 10.5L2.5 7.5" />
      {/* Lash 2 */}
      <path d="M7 8.5L6 5" />
      {/* Lash 3 (Center long) */}
      <path d="M12 7.5V3.5" />
      {/* Lash 4 */}
      <path d="M17 8.5L18 5" />
      {/* Lash 5 */}
      <path d="M20 10.5L21.5 7.5" />
      {/* Soft lower lash line hint */}
      <path d="M7 14.5c2.5 2 7.5 2 10 0" strokeDasharray="1 2" />
    </svg>
  );
}

// 5. Arabesque Henna Bloom / Botanical Mandala
export function IconHennaBloom({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Central jewel dot */}
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      {/* 4 Petal arches */}
      <path d="M12 6c-2 2-2 4 0 6 2-2 2-4 0-6z" />
      <path d="M12 18c-2-2-2-4 0-6 2 2 2 4 0 6z" />
      <path d="M6 12c2-2 4-2 6 0-2 2-4 2-6 0z" />
      <path d="M18 12c-2-2-4-2-6 0 2 2 4 2 6 0z" />
      {/* Outer botanical droplets */}
      <circle cx="12" cy="3" r="1" fill="currentColor" />
      <circle cx="12" cy="21" r="1" fill="currentColor" />
      <circle cx="3" cy="12" r="1" fill="currentColor" />
      <circle cx="21" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}

// 6. Arched Atelier Vanity Mirror & Ambient Glow
export function IconVanityMirror({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Architectural arch mirror frame */}
      <path d="M6 21V9a6 6 0 0 1 12 0v12" />
      {/* Inner glass reflection line */}
      <path d="M10 7a3 3 0 0 1 4 0v9" strokeDasharray="2 3" />
      {/* Marble pedestal stand */}
      <line x1="4" y1="21" x2="20" y2="21" />
    </svg>
  );
}

// 7. Botanical Facial Drop & Pure Skincare
export function IconFacialDrop({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Pure serum teardrop */}
      <path d="M12 2.5C12 2.5 5 11 5 16a7 7 0 0 0 14 0c0-5-7-13.5-7-13.5z" />
      {/* Organic reflection highlight */}
      <path d="M9 15a4 4 0 0 0 4 4" strokeDasharray="1.5 2.5" />
    </svg>
  );
}

// 8. 4-Point High-Fashion Diamond Sparkle (✦)
export function IconSparkle({ size = 18, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      {/* Bespoke 4-point concave diamond star */}
      <path d="M12 1c.5 6 4.5 10 10.5 10.5-6 .5-10 4.5-10.5 10.5C11.5 16 7.5 12 1.5 11.5 7.5 11 11.5 7 12 1z" />
    </svg>
  );
}

// 9. Delicate Couture Verification Checkmark
export function IconCheckAtelier({ size = 16, className = "", strokeWidth = 1.6, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Feather-touch check stroke */}
      <path d="M4.5 12.5l5 5L19.5 6.5" />
    </svg>
  );
}

// 10. Jewel Editorial Star
export function IconStarJewel({ size = 16, className = "", filled = true, ...props }: IconProps & { filled?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <polygon points="12 2.5 14.9 8.6 21.6 9.4 16.6 14.1 18 20.7 12 17.3 6 20.7 7.4 14.1 2.4 9.4 9.1 8.6 12 2.5" />
    </svg>
  );
}

// 11. Luxury Boutique Paper Shopping Bag (Chanel / Siella Style)
export function IconShoppingBag({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Bag body */}
      <path d="M4 8h16l-1.5 13H5.5L4 8z" />
      {/* Silk ribbon handle */}
      <path d="M8.5 10V6a3.5 3.5 0 0 1 7 0v4" />
    </svg>
  );
}

// 12. Razor-Thin Minimal Search Loupe
export function IconSearch({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Loupe optic circle */}
      <circle cx="11" cy="11" r="7" />
      {/* Hairline handle */}
      <path d="M16.5 16.5L21.5 21.5" />
    </svg>
  );
}

// 13. Couture Heart
export function IconHeart({ size = 20, className = "", strokeWidth = 1.3, filled = false, ...props }: IconProps & { filled?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

// 14. Minimal Atelier Appointment Folio / Calendar
export function IconCalendar({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Folio outline */}
      <rect x="3" y="5" width="18" height="16" rx="2" />
      {/* Header divider */}
      <line x1="3" y1="10" x2="21" y2="10" />
      {/* Top hanger pins */}
      <line x1="7" y1="2.5" x2="7" y2="5.5" />
      <line x1="17" y1="2.5" x2="17" y2="5.5" />
      {/* Event day dot */}
      <circle cx="12" cy="15" r="1.2" fill="currentColor" />
    </svg>
  );
}

// 15. Swiss Minimalist Timepiece / Clock
export function IconClock({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      {/* Hour and minute hands at 10:10 */}
      <path d="M12 7.5V12l3.2 2" />
    </svg>
  );
}

// 16. Architectural Location Marker
export function IconLocationPin({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M12 21s-7-6.5-7-11.5a7 7 0 0 1 14 0c0 5-7 11.5-7 11.5z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

// 17. Concierge Telephone Handset
export function IconPhone({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

// 18. Luxury Sealed Letter Envelope
export function IconMail({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

// 19. Luxury WhatsApp Glyph
export function IconWhatsApp({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Speech bubble */}
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      {/* Miniature phone handset */}
      <path d="M9.5 8.5c-.3 0-.6.3-.6.6 0 2.5 2 4.5 4.5 4.5.3 0 .6-.3.6-.6v-1c0-.2-.1-.4-.3-.5l-1-.5c-.2-.1-.4-.1-.6.1l-.4.4c-.2-.2-.6-.6-.8-.8l.4-.4c.2-.2.2-.4.1-.6l-.5-1c-.1-.2-.3-.3-.5-.3h-.5z" />
    </svg>
  );
}

// 20. Luxury Instagram Camera Glyph
export function IconInstagram({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

// 21. Luxury TikTok Glyph
export function IconTikTok({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

// 22. Haute Couture Hairline Editorial Arrow (—→)
export function IconArrowRight({ size = 18, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <line x1="3" y1="12" x2="20" y2="12" />
      <polyline points="14 6 20 12 14 18" />
    </svg>
  );
}

// 23. Optical Chevron Left & Right & Down
export function IconChevronLeft({ size = 18, className = "", strokeWidth = 1.4, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

export function IconChevronRight({ size = 18, className = "", strokeWidth = 1.4, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <polyline points="9 6 15 12 9 18" />
    </svg>
  );
}

export function IconChevronDown({ size = 16, className = "", strokeWidth = 1.4, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

// 24. Circular Editorial Play Button
export function IconPlay({ size = 20, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <polygon points="8 5 19 12 8 19 8 5" />
    </svg>
  );
}

export function IconPause({ size = 20, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}

// 25. Editorial Typographic Quote Mark
export function IconQuote({ size = 24, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M10 9a3 3 0 0 0-3-3C5.3 6 4 7.3 4 9c0 2.2 1.8 4 4 4v2c0 1.7-1.3 3-3 3v2c2.8 0 5-2.2 5-5V9zm10 0a3 3 0 0 0-3-3c-1.7 0-3 1.3-3 3 0 2.2 1.8 4 4 4v2c0 1.7-1.3 3-3 3v2c2.8 0 5-2.2 5-5V9z" />
    </svg>
  );
}

// 26. Pure Quality Shield / Guarantee Crest
export function IconShield({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

// 27. Atelier Ribbon Rosette / Award Seal
export function IconAward({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <circle cx="12" cy="8" r="6" />
      <polyline points="8.21 13.89 7 22 12 19 17 22 15.79 13.88" />
    </svg>
  );
}

// 28. Minimal Boutique Offer Tag
export function IconTag({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  );
}

// 29. Clean Plus & Minus
export function IconPlus({ size = 18, className = "", strokeWidth = 1.4, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

export function IconMinus({ size = 18, className = "", strokeWidth = 1.4, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

// 30. Sound Controls
export function IconVolume({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

export function IconVolumeMute({ size = 20, className = "", strokeWidth = 1.3, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}
