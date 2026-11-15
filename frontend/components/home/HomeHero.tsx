"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { IconArrowRight, IconChevronRight } from "@/components/icons/SalonIcons";
import pagesData from "@/data/pages.json";
import MediaBackground from "@/components/media/MediaBackground";

export default function HomeHero() {
  const heroData = pagesData.home;
  const headline = heroData.headline;
  const styleTicker = heroData.styleTicker || [];

  return (
    <section className="relative min-h-[96svh] w-full flex flex-col justify-between overflow-hidden pt-28 pb-0 bg-[var(--bg)]">
      {/* ─── Layer 1: Full-Bleed MediaBackground with Bottom FadeTo Dissolve ─── */}
      <div className="absolute inset-0 z-0">
        <MediaBackground
          media={heroData.hero as any}
          priority={true}
          alt="Two Fold Beauty Salon Dubai"
          className="w-full h-full"
        />
      </div>

      {/* ─── Layer 2: Hero Editorial Content Stage ─── */}
      <div className="relative z-10 max-w-[var(--max-w)] mx-auto px-6 sm:px-10 w-full my-auto py-12 flex flex-col items-center text-center">
        {/* Subtle Upper Atelier Label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface)]/90 backdrop-blur-sm text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[var(--primary)] font-sans font-semibold mb-6 shadow-sm"
        >
          <span>{headline.label}</span>
        </motion.div>

        {/* ─── Giant Signature Script Overlapping Word (V3 signature device) ─── */}
        <div className="relative w-full flex items-center justify-center select-none pointer-events-none">
          <span
            className="font-script text-[clamp(4.5rem,15vw,13rem)] text-[var(--accent)]/45 leading-[0.7] transform -rotate-2 block filter drop-shadow-sm transition-all duration-700 animate-script-reveal"
          >
            {headline.scriptWord}
          </span>
        </div>

        {/* ─── Main Serif H1 with Line-Reveal Mask (Makeupy reference) ─── */}
        <div className="-mt-6 sm:-mt-10 max-w-4xl space-y-2">
          <h1 className="font-serif text-[clamp(2.4rem,6vw,5.5rem)] font-light text-[var(--primary-ink)] tracking-tight leading-[1.08] drop-shadow-md">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                {headline.h1Line1}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="block italic font-normal text-[var(--accent-2)]"
              >
                {headline.h1Line2}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-base text-[var(--primary-ink)]/90 font-sans leading-relaxed max-w-xl mx-auto pt-3 font-light drop-shadow-sm"
          >
            {headline.tagline}
          </motion.p>
        </div>

        {/* ─── CTA Actions: Solid Filled Pill (NO OUTLINES) ─── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-4 pt-8"
        >
          <Link
            href="/book"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[var(--primary)] text-[var(--primary-ink)] text-xs uppercase tracking-[0.22em] font-medium shadow-md hover:bg-[var(--primary-hover)] transition-all duration-300"
          >
            <span>Book Your Look</span>
            <IconArrowRight size={14} />
          </Link>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 px-6 py-4 rounded-full bg-[var(--surface)]/90 backdrop-blur-sm text-[var(--primary)] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[var(--surface)] transition-all shadow-sm"
          >
            <span>Explore Services</span>
            <IconChevronRight size={14} className="text-[var(--accent)]" />
          </Link>
        </motion.div>
      </div>

      {/* ─── Layer 3: Bottom Style Ticker with ✦ (Makeupy reference) ─── */}
      <div className="relative z-10 w-full py-3.5 bg-[var(--surface)] text-[var(--primary)] text-xs font-sans uppercase tracking-[0.26em] font-semibold overflow-hidden shadow-sm border-0">
        <div className="marquee">
          <div className="marquee__track">
            {Array.from({ length: 4 }).map((_, repeatIdx) => (
              <div key={repeatIdx} className="inline-flex items-center gap-8">
                {styleTicker.map((style, idx) => (
                  <span key={idx} className="inline-flex items-center gap-8">
                    <span>{style}</span>
                    <span className="text-[var(--accent)] font-serif text-sm">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

