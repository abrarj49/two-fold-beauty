"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, ChevronRight, Calendar } from "lucide-react";
import pagesData from "@/data/pages.json";
import MediaBackground from "@/components/media/MediaBackground";

export default function HeroArchSection() {
  const heroData = pagesData.home;
  const chips = heroData.serviceChips || [];
  const [activeChipIndex, setActiveChipIndex] = useState(0);

  // Cycle floating service chips every 5.5s
  useEffect(() => {
    if (chips.length <= 1) return;
    const interval = setInterval(() => {
      setActiveChipIndex((prev) => (prev + 1) % chips.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [chips.length]);

  const activeChip = chips[activeChipIndex];

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-28 pb-16 bg-transparent">
      {/* ─── Layer 0: Giant Background Wordmark Crossing Behind ─── */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center pointer-events-none select-none z-0">
        <h1 className="font-serif text-[clamp(4.5rem,14vw,20rem)] font-light tracking-[-0.04em] text-[#942548]/12 leading-none whitespace-nowrap">
          Two Fold
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[75vh]">
        {/* ─── Left Column: Editorial Typography & Actions (5 cols) ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 space-y-6 sm:space-y-8"
        >
          {/* Tracked Atelier Label */}
          <div className="inline-flex items-center gap-2.5">
            <span className="w-6 h-[1px] bg-[#C8A49F]" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#942548] font-sans font-semibold">
              {heroData.headline?.label || "BEAUTY ATELIER — DUBAI"}
            </span>
          </div>

          {/* Main Headline with Cormorant Italic Emphasis Word */}
          <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-[#942548] tracking-tight leading-[1.06]">
            Luxury beauty, <br />
            <span className="italic font-normal text-[#74201F]">folded</span> into
            you.
          </h2>

          {/* Editorial Tagline */}
          <p className="text-xs sm:text-sm text-[#2A0A0D]/75 font-sans leading-relaxed max-w-md font-light">
            {heroData.headline?.tagline ||
              "Private couture artistry delivered directly to your residence or hotel suite across Dubai. Unhurried, hygienic, and bespoke."}
          </p>

          {/* CTA Actions (Solid Wine Pill, NO OUTLINES) */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#942548] text-[#FFF9F6] text-xs uppercase tracking-[0.2em] font-medium shadow-lg hover:bg-[#64151C] transition-all duration-300"
            >
              <span>Reserve Session</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-4 py-3.5 text-xs font-sans text-[#942548] font-medium tracking-wide hover:underline transition-all"
            >
              <span>Explore Services</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#C8A49F]" />
            </Link>
          </div>

          {/* Trust Attributes */}
          <div className="pt-4 flex items-center gap-6 text-[11px] text-black font-medium font-sans">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#C8A49F]" />
              Complimentary Bridal Trials
            </span>
            <span>·</span>
            <span>7 Days a Week in Dubai</span>
          </div>
        </motion.div>

        {/* ─── Right Column: The Arch Media Window & Floating Service Chip (7 cols) ─── */}
        <div className="lg:col-span-7 flex justify-center lg:justify-end relative">
          {/* ─── The Arch Media Window (Arch Top: 999px 999px 4px 4px, NO BORDER) ─── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[420px] lg:max-w-[460px] aspect-[9/14] rounded-t-full rounded-b-[4px] overflow-hidden shadow-[0_30px_70px_rgba(42,10,13,0.14)] bg-[#F5E3DE]"
          >
            {/* Editable MediaBackground Component */}
            <MediaBackground
              media={heroData.hero as any}
              priority={true}
              alt="Two Fold Beauty Salon Dubai Luxury Artistry"
              className="w-full h-full"
            />

            {/* Inner Arch Ambient Sheen */}
            <div className="absolute inset-0 pointer-events-none rounded-t-full rounded-b-[4px] shadow-[inset_0_0_80px_rgba(43,7,9,0.3)]" />
          </motion.div>

          {/* ─── Floating Service Chip (Corner Radius: 4px, NO BORDER, Tonal Cream) ─── */}
          {activeChip && (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeChip.name}
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-4 left-2 sm:-left-6 z-20 bg-[#FFF9F6] p-3.5 sm:p-4 rounded-[4px] shadow-[0_18px_36px_rgba(42,10,13,0.12)] max-w-[270px] sm:max-w-[310px] w-full border-none"
              >
                <Link
                  href="/book"
                  className="flex items-center gap-3.5 group"
                >
                  <div className="relative w-12 h-14 rounded-[4px] overflow-hidden shrink-0 bg-[#F5E3DE]">
                    <Image
                      src={activeChip.image}
                      alt={activeChip.name}
                      fill
                      sizes="60px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="overflow-hidden flex-1">
                    <span className="text-[9px] uppercase tracking-widest text-[#C8A49F] font-sans font-semibold block">
                      {activeChip.category}
                    </span>
                    <h5 className="font-serif text-sm font-medium text-[#942548] truncate">
                      {activeChip.name}
                    </h5>
                    <div className="flex items-center justify-between mt-1 text-[11px] font-sans">
                      <span className="font-semibold text-[#2A0A0D]">
                        {activeChip.price}
                      </span>
                      <span className="text-[#942548] group-hover:translate-x-0.5 transition-transform flex items-center">
                        Book →
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* ─── Left Edge Scroll Cue ─── */}
      <div className="absolute left-6 bottom-8 hidden lg:flex items-center gap-3 z-10">
        <span className="text-[9px] uppercase tracking-[0.3em] font-sans text-[#2A0A0D]/50 [writing-mode:vertical-lr] rotate-180">
          Scroll
        </span>
        <div className="w-[1px] h-10 bg-[#C8A49F]/40 relative overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-1/2 bg-[#942548]"
          />
        </div>
      </div>
    </section>
  );
}
