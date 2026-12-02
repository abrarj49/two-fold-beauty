"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { IconArrowRight, IconSparkle } from "@/components/icons/SalonIcons";
import { MotionReveal } from "@/components/motion/MotionReveal";

export default function HomeAbout() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const img1Parallax = useTransform(scrollYProgress, [0, 1], [-25, 25]);
  const img2Parallax = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [-10, 20]);

  return (
    <section ref={containerRef} className="relative py-10 sm:py-14 px-6 sm:px-10 bg-[var(--bg)] overflow-hidden">
      <div className="relative z-10 max-w-[var(--max-w)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        {/* ─── Left Column: Statement & Narrative (6 cols) ─── */}
        <MotionReveal direction="left" className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-soft)] text-[10px] uppercase tracking-[0.26em] text-[var(--primary)] font-sans font-semibold">
            <IconSparkle size={12} className="text-[var(--accent)]" />
            <span>ABOUT TWO FOLD</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[var(--primary)] tracking-tight leading-[1.16]">
            Luxury salon care in the{" "}
            <span className="italic font-normal text-[var(--accent)]">comfort of your home.</span>
          </h2>

          <p className="text-sm sm:text-base text-black font-medium font-sans leading-relaxed max-w-xl">
            Enjoy professional beauty services without the hassle of Dubai traffic or crowded salon waiting rooms. We bring licensed makeup artists, hairstylists, nail technicians, and henna specialists straight to your home, villa, or hotel.
          </p>

          {/* Prominent CTA Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#942548] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#731934] transition-all shadow-md"
            >
              <span>Book Home Service</span>
              <IconArrowRight size={14} />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-[#942548] text-xs uppercase tracking-widest font-semibold hover:bg-[#FDE2E8] transition-all border border-[#942548]/20 shadow-sm"
            >
              <span>About Two Fold</span>
            </Link>
          </div>
        </MotionReveal>

        {/* ─── Right Column: Overlapping Stacked Images with Spatial Scroll Parallax ─── */}
        <MotionReveal direction="right" delay={0.2} className="lg:col-span-6 relative flex items-center justify-center min-h-[380px] sm:min-h-[440px]">
          {/* Ambient Breathing Luxury Glow Halo */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.35, 0.55, 0.35],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-6 rounded-full bg-gradient-to-tr from-[var(--accent)]/15 via-[#F8EAEF] to-[var(--accent)]/25 blur-3xl pointer-events-none"
          />

          {/* Main Portrait: Arch Shape (Center Tall) with Scroll Parallax */}
          <motion.div
            style={{ y: img1Parallax }}
            whileHover={{
              scale: 1.03,
              transition: { duration: 0.4, ease: "easeOut" },
            }}
            className="img-zoom-parent relative w-56 sm:w-72 aspect-[3/4] rounded-t-full rounded-b-[4px] overflow-hidden shadow-[0_24px_60px_rgba(148,37,72,0.18)] bg-[var(--bg-soft)] z-10 cursor-pointer group"
          >
            <Image
              src="/media/natural_elegant_bridal_makeup.webp"
              alt="Two Fold Master Artistry"
              fill
              sizes="320px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Ambient luxury light sheen */}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary)]/25 via-transparent to-white/10 opacity-70 pointer-events-none" />
          </motion.div>

          {/* Secondary Stacked Image: Counter-Parallax */}
          <motion.div
            style={{ y: img2Parallax }}
            whileHover={{
              scale: 1.06,
              zIndex: 30,
              transition: { duration: 0.35, ease: "easeOut" },
            }}
            className="img-zoom-parent absolute -bottom-4 -left-2 sm:bottom-0 sm:left-4 w-44 sm:w-52 aspect-square rounded-tl-[54px] rounded-br-[54px] rounded-tr-[4px] rounded-bl-[4px] overflow-hidden shadow-[0_20px_50px_rgba(148,37,72,0.2)] bg-[var(--surface)] z-20 cursor-pointer group"
          >
            <Image
              src="/media/bridal_hair_styling_updo.webp"
              alt="Couture Hair Styling"
              fill
              sizes="220px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#942548]/30 via-transparent to-white/15 pointer-events-none" />
          </motion.div>

          {/* Tertiary Subtle Accent Card with Scroll Rotate */}
          <motion.div
            style={{ rotate: badgeRotate }}
            whileHover={{
              scale: 1.07,
              opacity: 1,
              zIndex: 25,
              transition: { duration: 0.35, ease: "easeOut" },
            }}
            className="img-zoom-parent absolute top-2 right-2 sm:right-4 w-32 sm:w-40 aspect-square rounded-tl-[4px] rounded-br-[4px] rounded-tr-[44px] rounded-bl-[44px] overflow-hidden shadow-[0_14px_40px_rgba(148,37,72,0.14)] bg-[var(--bg-soft)] z-0 opacity-90 cursor-pointer group"
          >
            <Image
              src="/media/arabic_bridal_henna_design.webp"
              alt="Organic Henna Artistry"
              fill
              sizes="160px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary)]/35 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </MotionReveal>
      </div>
    </section>
  );
}

