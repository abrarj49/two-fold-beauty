"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import MediaBackground, { MediaItem } from "@/components/media/MediaBackground";

interface Props {
  media?: MediaItem | string;
  scriptTitle: string;
  subtitle?: string;
  statement?: string;
  lightText?: boolean;
  compact?: boolean;
}

export default function PageHero({
  media,
  scriptTitle,
  subtitle,
  statement,
  lightText = true, // Default to rich, legible dark aesthetic
  compact = false,
}: Props) {
  const minHeightClass = compact
    ? "min-h-[38svh] sm:min-h-[44svh]"
    : "min-h-[46svh] sm:min-h-[52svh]";

  const imageSrc =
    typeof media === "string"
      ? media
      : media?.src || "/media/luxury_bridal_makeup_application_hero.webp";

  return (
    <section
      className={`relative ${minHeightClass} w-full flex flex-col justify-end overflow-hidden pt-12 sm:pt-16 pb-12 sm:pb-14 bg-[#25060A] text-white`}
    >
      {/* ─── Layer 1: Atmospheric Background Photo ─── */}
      <div className="absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt={scriptTitle}
          fill
          priority
          className="object-cover object-[center_35%]"
          sizes="100vw"
        />
        {/* Rich Dark Gradient Scrim for 100% Contrast & Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#200508] via-[#2A0A0D]/85 to-black/60" />
      </div>

      {/* ─── Layer 2: Content Stage (Clean, High Contrast, Human) ─── */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 text-center flex flex-col items-center">
        
        {/* Subtitle / Category Label Badge */}
        {subtitle && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-2"
          >
            <span className="inline-block text-[10px] sm:text-xs font-sans uppercase tracking-[0.25em] font-semibold px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#F7D8E0] shadow-sm">
              {subtitle}
            </span>
          </motion.div>
        )}

        {/* Hand-Brushed Script Title in Elegant Champagne / Soft Rose */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-2 relative"
        >
          <h1 className="font-script text-[clamp(3.8rem,10vw,7.5rem)] text-[#FFF2F5] leading-[0.9] select-none filter drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
            {scriptTitle}
          </h1>
        </motion.div>

        {/* Clear, Readable Statement Text */}
        {statement && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mx-auto pt-1"
          >
            <p className="text-sm sm:text-base font-sans text-white/90 leading-relaxed font-normal drop-shadow-sm">
              {statement}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
