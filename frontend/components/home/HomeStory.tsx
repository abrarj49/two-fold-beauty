"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { IconArrowRight } from "@/components/icons/SalonIcons";
import { MotionReveal } from "@/components/motion/MotionReveal";

export default function HomeStory() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imgLeftY = useTransform(scrollYProgress, [0, 1], [-25, 25]);
  const imgRightY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const scriptRotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);

  return (
    <section ref={containerRef} className="relative py-14 sm:py-36 px-6 sm:px-10 bg-[var(--primary)] text-white overflow-hidden">
      <div className="relative z-10 max-w-[var(--max-w)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* ─── Left Image: Arch Shape with Scroll Parallax ─── */}
        <MotionReveal direction="left" className="lg:col-span-3 flex justify-center lg:justify-start">
          <motion.div
            style={{ y: imgLeftY }}
            whileHover={{ scale: 1.04, transition: { duration: 0.35 } }}
            className="img-zoom-parent relative w-64 sm:w-72 lg:w-80 aspect-[3/4] rounded-t-full rounded-b-[4px] overflow-hidden shadow-2xl bg-[var(--primary-hover)] cursor-pointer group"
          >
            <Image
              src="/media/bridal_updo_hairstyle_portfolio.webp"
              alt="Two Fold Bridal Artistry"
              fill
              sizes="340px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary)]/60 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </MotionReveal>

        {/* ─── Centre Narrative: Script Word + Uppercase Serif + Stats (6 cols) ─── */}
        <MotionReveal direction="up" delay={0.15} className="lg:col-span-6 text-center space-y-6">
          {/* Script word "story" with dynamic scroll rotation */}
          <motion.div
            style={{ rotate: scriptRotate }}
            className="relative flex justify-center -mb-6 select-none pointer-events-none"
          >
            <span className="font-script text-[clamp(3.5rem,8vw,5.5rem)] text-[var(--script-on-dark)] leading-none block">
              story
            </span>
          </motion.div>

          <h2 className="font-serif text-3xl sm:text-5xl font-semibold uppercase tracking-wider text-white leading-tight">
            Passion For Perfection
          </h2>

          <p className="text-xs sm:text-sm text-white/85 font-sans leading-relaxed font-normal max-w-lg mx-auto">
            From weddings in Downtown to private parties on Palm Jumeirah, Two Fold delivers expert beauty care right to your door. We focus on personal care, strict cleanliness, and beautiful results for every client.
          </p>

          {/* Two Big Stat Numbers in Champagne Serif */}
          <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/20 max-w-md mx-auto">
            <div className="text-center">
              <span className="font-serif text-4xl sm:text-5xl font-semibold text-[var(--accent-2)] block leading-none">
                120+
              </span>
              <span className="text-[10px] uppercase tracking-[0.24em] text-white/70 font-sans font-semibold mt-2 block">
                Weddings & Events
              </span>
            </div>

            <div className="text-center border-l border-white/20">
              <span className="font-serif text-4xl sm:text-5xl font-semibold text-[var(--accent-2)] block leading-none">
                800+
              </span>
              <span className="text-[10px] uppercase tracking-[0.24em] text-white/70 font-sans font-semibold mt-2 block">
                Happy Brides
              </span>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/about"
              className="btn-pill inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--accent-2)] text-[var(--primary)] text-xs uppercase tracking-widest font-semibold hover:bg-[var(--accent)] hover:text-white transition-colors"
            >
              <span>Read Our Story</span>
              <IconArrowRight size={14} />
            </Link>
          </div>
        </MotionReveal>

        {/* ─── Right Image: Leaf-Corner Shape with Scroll Counter-Parallax ─── */}
        <MotionReveal direction="right" delay={0.3} className="lg:col-span-3 flex justify-center lg:justify-end">
          <motion.div
            style={{ y: imgRightY }}
            whileHover={{ scale: 1.04, transition: { duration: 0.35 } }}
            className="img-zoom-parent relative w-64 sm:w-72 lg:w-80 aspect-[3/4] rounded-tl-[80px] rounded-br-[80px] rounded-tr-[4px] rounded-bl-[4px] overflow-hidden shadow-2xl bg-[var(--primary-hover)] cursor-pointer group"
          >
            <Image
              src="/media/arabic_bridal_henna_design.webp"
              alt="Intricate Henna Design"
              fill
              sizes="340px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary)]/60 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </MotionReveal>
      </div>
    </section>
  );
}
