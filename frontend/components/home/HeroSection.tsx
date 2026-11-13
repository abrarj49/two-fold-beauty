"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";

interface FeaturedChip {
  name: string;
  category: string;
  priceFrom: number;
  image: string;
  href: string;
}

const featuredChips: FeaturedChip[] = [
  {
    name: "Bridal Makeup & Trial",
    category: "Signature Luxury",
    priceFrom: 800,
    image: "/media/luxury_bridal_makeup_application_hero.webp",
    href: "/services/makeup/bridal-makeup",
  },
  {
    name: "Intricate Arabic Henna",
    category: "Traditional Artistry",
    priceFrom: 200,
    image: "/media/arabic_bridal_henna_design.webp",
    href: "/services/henna/arabic-henna-designs",
  },
  {
    name: "Bridal Hair Styling",
    category: "Couture Styling",
    priceFrom: 500,
    image: "/media/bridal_hair_styling_updo.webp",
    href: "/services/hair/bridal-hair-styling",
  },
  {
    name: "Luxury Pedicure & Manicure",
    category: "Home Spa",
    priceFrom: 120,
    image: "/media/nails_manicure_pedicure_hero.webp",
    href: "/services/manicure-pedicure",
  },
];

export default function HeroSection() {
  const [chipIndex, setChipIndex] = useState(0);

  // Cycle floating chip every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setChipIndex((prev) => (prev + 1) % featuredChips.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const currentChip = featuredChips[chipIndex];

  return (
    <section className="relative w-full h-[100svh] min-h-[700px] flex items-center justify-center overflow-hidden bg-[#2A0A0D]">
      {/* Background Photography with Warm Luxury Grade */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/media/luxury_bridal_makeup_application_hero.webp"
          alt="Two Fold Beauty Salon Dubai Luxury Makeup"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105 animate-[pulse_10s_ease-in-out_infinite]"
        />
        {/* Editorial Gradients & Tint (never pure black, burgundy tinted) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2A0A0D] via-[#2A0A0D]/50 to-[#2A0A0D]/70" />
        <div className="absolute inset-0 bg-[#4D0E13]/25 mix-blend-color" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 w-full pt-20 flex flex-col items-center text-center">
        {/* Small Tracked Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="h-[1px] w-8 bg-[#C8A49F]" />
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.35em] text-[#C8A49F] font-sans font-medium">
            Beauty Salon — Dubai
          </span>
          <span className="h-[1px] w-8 bg-[#C8A49F]" />
        </motion.div>

        {/* Giant Serif Display Typography */}
        <div className="relative overflow-hidden mb-6">
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
            className="font-serif text-[14vw] sm:text-[11vw] lg:text-[8.5rem] leading-[0.9] font-normal tracking-tight text-[#FFF9F6]"
          >
            Two Fold
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="font-serif italic text-2xl sm:text-4xl lg:text-5xl text-[#C8A49F] font-light mt-2 tracking-wide"
          >
            Beauty, folded into you.
          </motion.p>
        </div>

        {/* Subtitle statement */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="max-w-xl text-sm sm:text-base text-[#FBF1EE]/80 leading-relaxed font-sans font-light mb-10"
        >
          Luxury mobile bridal & party artistry, couture hair, henna, and hotel-spa pampering delivered directly to your home in Dubai.
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Button href="/book" variant="secondary" size="lg" className="shadow-lg">
            <span>Reserve Appointment</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>

          <Button
            href="https://wa.me/971505088827?text=Hello%20Two%20Fold%2C%20I%20would%20like%20to%20book%20a%20home%20beauty%20service"
            variant="outline"
            size="lg"
            className="!text-[#FFF9F6] !border-white/30 hover:!bg-white/10"
          >
            <span>Book via WhatsApp</span>
          </Button>
        </motion.div>
      </div>

      {/* Floating Service Chip (Wonder Theme Beauty Reference Pattern) */}
      <div className="absolute bottom-10 right-6 sm:right-10 z-20 hidden md:block">
        <AnimatePresence mode="wait">
          <motion.div
            key={chipIndex}
            initial={{ opacity: 0, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="bg-[#FFF9F6]/95 backdrop-blur-md p-3.5 pr-5 rounded-2xl shadow-2xl border border-[#C8A49F]/30 flex items-center gap-3.5 max-w-xs group cursor-pointer hover:bg-white transition-colors"
          >
            <Link href={currentChip.href} className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-[#C8A49F]/20">
                <Image
                  src={currentChip.image}
                  alt={currentChip.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#B88A6A]" />
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#4D0E13]/70 font-semibold font-sans">
                    {currentChip.category}
                  </span>
                </div>
                <h4 className="font-serif text-sm font-medium text-[#2A0A0D] leading-tight mt-0.5 group-hover:text-[#4D0E13] transition-colors">
                  {currentChip.name}
                </h4>
                <p className="text-[11px] text-[#C8A49F] font-sans font-medium mt-0.5">
                  From AED {currentChip.priceFrom}
                </p>
              </div>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-[#C8A49F]"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] font-sans opacity-70">
          Scroll
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce opacity-80" />
      </motion.div>
    </section>
  );
}

