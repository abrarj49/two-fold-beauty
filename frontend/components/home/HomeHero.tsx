"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { IconArrowRight, IconChevronRight } from "@/components/icons/SalonIcons";
import pagesData from "@/data/pages.json";

const heroSlides = [
  {
    image: "/media/luxury_bridal_makeup_application_hero.webp",
    caption: "Haute Bridal Couture",
  },
  {
    image: "/media/glamorous_bridal_makeup_portfolio.webp",
    caption: "Flawless Red Carpet Glam",
  },
  {
    image: "/media/arabic_bridal_henna_design.webp",
    caption: "Intricate Organic Henna",
  },
  {
    image: "/media/salon_ambiance_interior_shot.webp",
    caption: "Atelier Sanctuary Experience",
  },
  {
    image: "/media/bridal_hair_styling_updo.webp",
    caption: "Sculpted Bridal Hair & Updos",
  },
];

export default function HomeHero() {
  const heroData = pagesData.home;
  const headline = heroData.headline;
  const [currentSlide, setCurrentSlide] = useState(0);
  const containerRef = useRef<HTMLElement>(null);

  // Parallax on scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scriptX = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);
  const contentY = useTransform(scrollYProgress, [0, 0.8], [0, 35]);

  // Auto-play slide transitions
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[calc(100svh-100px)] w-full flex flex-col justify-between overflow-hidden py-8 sm:py-12 bg-[#200508] text-white"
    >
      {/* ─── Layer 1: Background Image Carousel with Parallax & Cross-Fade ─── */}
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={heroSlides[currentSlide].image}
              alt="Two Fold Beauty Salon Dubai"
              fill
              priority
              className="object-cover object-center"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* High-Contrast Luminous Dark Overlay for 100% Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#200508] via-[#2A0A0D]/75 to-black/60 z-10" />
      </motion.div>

      {/* ─── Layer 2: Hero Editorial Content Stage with Smooth Scroll Fade ─── */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-20 max-w-5xl mx-auto px-6 sm:px-10 w-full my-auto py-8 sm:py-12 flex flex-col items-center text-center"
      >
        
        {/* Subtle Upper Atelier Label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#F7D8E0] font-sans font-semibold mb-4 shadow-sm"
        >
          <span>{headline.label || "PREMIER MOBILE BEAUTY ATELIER"}</span>
        </motion.div>

        {/* Signature Script Overlapping Word with Smooth Scroll Drift */}
        <motion.div
          style={{ x: scriptX }}
          className="relative w-full flex items-center justify-center select-none pointer-events-none"
        >
          <span className="font-script text-[clamp(4.2rem,13vw,10.5rem)] text-[#F7D8E0]/35 leading-[0.7] transform -rotate-2 block filter drop-shadow-lg">
            {headline.scriptWord || "Bespoke"}
          </span>
        </motion.div>

        {/* Main Serif H1 */}
        <div className="-mt-5 sm:-mt-8 max-w-3xl space-y-3">
          <h1 className="font-serif text-[clamp(2.3rem,5.5vw,4.8rem)] font-light text-white tracking-tight leading-[1.08] drop-shadow-md">
            <span>{headline.h1Line1 || "Luxury Salon Experience"}</span>{" "}
            <span className="italic font-normal text-[#E8A9BA]">
              {headline.h1Line2 || "At Your Doorstep"}
            </span>
          </h1>

          <p className="text-xs sm:text-base text-white/90 font-sans leading-relaxed max-w-lg mx-auto pt-2 font-normal drop-shadow-sm">
            {headline.tagline || "Experience Dubai's premier mobile beauty sanctuary. Licensed makeup artists, hair stylists, and henna experts delivered to your villa, home, or hotel."}
          </p>
        </div>

        {/* CTA Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-8">
          <Link
            href="/book"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#942548] text-white text-xs uppercase tracking-[0.2em] font-medium shadow-xl hover:bg-[#68141b] hover:scale-105 transition-all duration-300"
          >
            <span>Book Appointment</span>
            <IconArrowRight size={14} />
          </Link>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 px-7 py-4 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs uppercase tracking-[0.18em] font-medium hover:bg-white/25 transition-all"
          >
            <span>Explore Services</span>
            <IconChevronRight size={14} />
          </Link>
        </div>

      </motion.div>

      {/* ─── Layer 3: Interactive Slider Navigation Dots ─── */}
      <div className="relative z-20 max-w-xs mx-auto flex items-center justify-center gap-2 pb-4">
        {heroSlides.map((slide, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrentSlide(i)}
            aria-label={`Go to slide ${i + 1}: ${slide.caption}`}
            className={`transition-all duration-300 rounded-full ${
              currentSlide === i
                ? "w-8 h-2 bg-[#E8A9BA]"
                : "w-2 h-2 bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
