"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { IconChevronLeft, IconChevronRight, IconStarJewel } from "@/components/icons/SalonIcons";
import { MotionReveal } from "@/components/motion/MotionReveal";

const reviews = [
  {
    name: "Fatima Al Maktoum",
    role: "Bride · Palm Jumeirah",
    service: "Bridal Platinum Package",
    quote:
      "The Two Fold team made my wedding morning so calm and special. My makeup stayed fresh and flawless all day through the entire ceremony. Best mobile salon in Dubai!",
    image: "/media/glamorous_bridal_makeup_portfolio.webp",
  },
  {
    name: "Elena Rostova",
    role: "Downtown Dubai",
    service: "Hollywood Waves & Glam",
    quote:
      "Having top stylists come to my apartment before an evening gala was pure luxury. Punctual, professional, and my hair had Hollywood-grade bounce that held all night.",
    image: "/media/side_profile_glitter_makeup.webp",
  },
  {
    name: "Sara Al Nuaimi",
    role: "Bride · Emirates Hills",
    service: "Henna Bridal Exclusive",
    quote:
      "The henna artist did the most intricate bridal mandalas I have ever seen. Deep mahogany stain and completely natural organic paste. Everyone praised my hands at the wedding!",
    image: "/media/arabic_bridal_henna_design.webp",
  },
  {
    name: "Chloe Vance",
    role: "Dubai Marina Resident",
    service: "Russian Gel Manicure & Pedicure",
    quote:
      "Flawless cuticle work and the gel lasted four full weeks without a chip. So convenient not having to spend an hour fighting Marina traffic for a salon appointment.",
    image: "/media/nails_manicure_pedicure_hero.webp",
  },
];

export default function HomeTestimonials() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const prev = () => {
    setCurrentIdx((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIdx((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const prevIdx = (currentIdx === 0 ? reviews.length - 1 : currentIdx - 1);
  const nextIdx = (currentIdx === reviews.length - 1 ? 0 : currentIdx + 1);

  const review = reviews[currentIdx];
  const prevReview = reviews[prevIdx];
  const nextReview = reviews[nextIdx];

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 bg-[#FFF5F7] overflow-hidden">
      <div className="relative z-10 max-w-[var(--max-w)] mx-auto">
        {/* Header */}
        <MotionReveal className="text-center space-y-3 pb-12 sm:pb-16">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#942548] font-sans font-bold block">
            CLIENT REVIEWS
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium sm:font-semibold text-[#942548] tracking-tight">
            What Our Clients <span className="italic font-normal">Say About Us</span>
          </h2>
        </MotionReveal>

        {/* ─── Carousel Wrapper with Faded Sides & Peeking Neighbor Cards ─── */}
        <div className="relative w-full">
          {/* Left Edge Subtle Gradient Fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-[#FFF5F7]/90 to-transparent z-30" />

          {/* Right Edge Subtle Gradient Fade */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-[#FFF5F7]/90 to-transparent z-30" />

          {/* Cards Track */}
          <div className="flex items-center justify-center gap-6 xl:gap-8 w-full">
            {/* Left Card: Full Size Previous Option (Click to go Previous) */}
            <div
              onClick={prev}
              role="button"
              tabIndex={0}
              aria-label={`View previous review by ${prevReview.name}`}
              className="hidden lg:block w-[480px] xl:w-[620px] shrink-0 opacity-80 hover:opacity-100 transition-all duration-300 cursor-pointer select-none -mr-16 xl:-mr-20 scale-[0.96] hover:scale-[0.99] group"
            >
              <div className="bg-white p-7 sm:p-9 rounded-[4px] shadow-lg border-0 space-y-5">
                {/* Header Strip with Stars and Navigation Label */}
                <div className="flex items-center justify-between pb-3 border-b border-[#FBF1EE]">
                  <span className="text-[10px] uppercase tracking-widest text-[#942548] font-sans font-bold flex items-center gap-1.5 group-hover:-translate-x-1 transition-transform">
                    <IconChevronLeft size={14} />
                    <span>Previous Review</span>
                  </span>
                  <div className="flex items-center gap-1 text-[#942548]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <IconStarJewel key={i} size={14} filled={true} />
                    ))}
                  </div>
                </div>

                {/* Card Body Matching Active Card Proportions */}
                <div className="grid grid-cols-12 gap-6 items-center">
                  <div className="col-span-4 relative aspect-[3/4] rounded-[4px] overflow-hidden bg-[#FDE2E8] shadow-sm">
                    <Image
                      src={prevReview.image}
                      alt={prevReview.name}
                      fill
                      sizes="220px"
                      className="object-cover"
                    />
                  </div>
                  <div className="col-span-8 space-y-3">
                    <p className="font-serif text-base sm:text-lg font-semibold text-black leading-relaxed italic line-clamp-3">
                      “{prevReview.quote}”
                    </p>
                    <div className="pt-2 border-t border-[#FBF1EE]">
                      <h5 className="font-serif text-base font-semibold text-[#942548]">
                        {prevReview.name}
                      </h5>
                      <span className="text-xs text-black/75 font-semibold font-sans block mt-0.5">
                        {prevReview.role} · {prevReview.service}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Active Center Card */}
            <div className="relative z-20 w-full max-w-2xl lg:max-w-[640px] xl:max-w-[680px] bg-white p-7 sm:p-10 lg:p-12 rounded-[4px] shadow-[0_20px_60px_rgba(148,37,72,0.12)] border-0 shrink-0">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-10 items-center">
                {/* Portrait Image (4 cols) */}
                <div className="md:col-span-4 flex justify-center">
                  <div className="relative w-40 sm:w-48 aspect-[3/4] rounded-[4px] overflow-hidden bg-[#FDE2E8] shadow-md">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={review.name}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={review.image}
                          alt={review.name}
                          fill
                          sizes="240px"
                          className="object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Testimonial Quote & Navigation (8 cols) */}
                <div className="md:col-span-8 space-y-5">
                  {/* Stars */}
                  <div className="flex items-center gap-1.5 text-[#942548]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <IconStarJewel key={i} size={16} filled={true} />
                    ))}
                  </div>

                  <div className="min-h-[110px] flex items-center">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={review.quote}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="font-serif text-lg sm:text-2xl font-semibold text-black leading-relaxed italic"
                      >
                        “{review.quote}”
                      </motion.p>
                    </AnimatePresence>
                  </div>

                  <div className="pt-3 border-t border-[#FBF1EE] flex items-center justify-between">
                    <div>
                      <h4 className="font-serif text-lg font-semibold text-[#942548]">
                        {review.name}
                      </h4>
                      <span className="text-xs text-black font-semibold font-sans block mt-0.5">
                        {review.role} · {review.service}
                      </span>
                    </div>

                    {/* Next/Prev Large Prominent Pill Controls */}
                    <div className="flex items-center gap-2.5">
                      <button
                        onClick={prev}
                        type="button"
                        aria-label="Previous review"
                        className="w-12 h-12 rounded-full bg-[#942548] text-white flex items-center justify-center hover:bg-[#68141b] active:scale-95 transition-all shadow-md"
                      >
                        <IconChevronLeft size={20} />
                      </button>
                      <button
                        onClick={next}
                        type="button"
                        aria-label="Next review"
                        className="w-12 h-12 rounded-full bg-[#942548] text-white flex items-center justify-center hover:bg-[#68141b] active:scale-95 transition-all shadow-md"
                      >
                        <IconChevronRight size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card: Full Size Next Option (Click to go Next) */}
            <div
              onClick={next}
              role="button"
              tabIndex={0}
              aria-label={`View next review by ${nextReview.name}`}
              className="hidden lg:block w-[480px] xl:w-[620px] shrink-0 opacity-80 hover:opacity-100 transition-all duration-300 cursor-pointer select-none -ml-16 xl:-ml-20 scale-[0.96] hover:scale-[0.99] group"
            >
              <div className="bg-white p-7 sm:p-9 rounded-[4px] shadow-lg border-0 space-y-5">
                {/* Header Strip with Stars and Navigation Label */}
                <div className="flex items-center justify-between pb-3 border-b border-[#FBF1EE]">
                  <span className="text-[10px] uppercase tracking-widest text-[#942548] font-sans font-bold flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                    <span>Next Review</span>
                    <IconChevronRight size={14} />
                  </span>
                  <div className="flex items-center gap-1 text-[#942548]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <IconStarJewel key={i} size={14} filled={true} />
                    ))}
                  </div>
                </div>

                {/* Card Body Matching Active Card Proportions */}
                <div className="grid grid-cols-12 gap-6 items-center">
                  <div className="col-span-4 relative aspect-[3/4] rounded-[4px] overflow-hidden bg-[#FDE2E8] shadow-sm">
                    <Image
                      src={nextReview.image}
                      alt={nextReview.name}
                      fill
                      sizes="220px"
                      className="object-cover"
                    />
                  </div>
                  <div className="col-span-8 space-y-3">
                    <p className="font-serif text-base sm:text-lg font-semibold text-black leading-relaxed italic line-clamp-3">
                      “{nextReview.quote}”
                    </p>
                    <div className="pt-2 border-t border-[#FBF1EE]">
                      <h5 className="font-serif text-base font-semibold text-[#942548]">
                        {nextReview.name}
                      </h5>
                      <span className="text-xs text-black/75 font-semibold font-sans block mt-0.5">
                        {nextReview.role} · {nextReview.service}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-2 pt-8">
            {reviews.map((r, i) => (
              <button
                key={r.name}
                onClick={() => setCurrentIdx(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`transition-all duration-300 rounded-full ${i === currentIdx
                    ? "w-8 h-2.5 bg-[#942548]"
                    : "w-2.5 h-2.5 bg-[#942548]/25 hover:bg-[#942548]/50"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
