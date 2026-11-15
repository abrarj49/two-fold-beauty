"use client";

import { motion } from "framer-motion";
import MediaBackground, { MediaItem } from "@/components/media/MediaBackground";

interface Props {
  media?: MediaItem;
  scriptTitle: string;
  subtitle?: string;
  statement?: string;
}

export default function PageHero({
  media,
  scriptTitle,
  subtitle,
  statement,
}: Props) {
  return (
    <section className="relative min-h-[70svh] w-full flex flex-col justify-end overflow-hidden pt-36 pb-16 bg-[var(--bg)]">
      {/* ─── Layer 1: Background Video / Image with Bottom Dissolve ─── */}
      <div className="absolute inset-0 z-0">
        <MediaBackground
          media={media}
          priority={true}
          alt={scriptTitle}
          className="w-full h-full"
        />
      </div>

      {/* ─── Layer 2: Editorial Script Title & Statement (Siella About Reference) ─── */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 text-center flex flex-col items-center">
        {/* Giant Hand-Brushed Script Title (Siella Reference #3) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-2"
        >
          <h1 className="font-script text-[clamp(4.2rem,13vw,10.5rem)] text-[var(--primary-ink)] leading-[0.85] filter drop-shadow-md select-none">
            {scriptTitle}
          </h1>
        </motion.div>

        {/* Subtitle / Category Label */}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm font-sans uppercase tracking-[0.28em] text-[var(--accent-2)] font-medium mb-6"
          >
            {subtitle}
          </motion.p>
        )}

        {/* Centered Statement Paragraph below (Siella Reference #3) */}
        {statement && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-[var(--ink)] font-sans leading-relaxed max-w-2xl mx-auto font-light pt-4 border-t border-[var(--ink-soft)]/20"
          >
            {statement}
          </motion.p>
        )}
      </div>
    </section>
  );
}

