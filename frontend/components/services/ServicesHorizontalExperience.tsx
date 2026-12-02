"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { toMediaUrl } from "@/lib/media";

export interface ServiceDisciplineCard {
  slug: string;
  name: string;
  tagline?: string;
  description: string;
  heroImage?: string;
  priceRange?: string;
  labels: string[];
  serviceCount: number;
}

interface Props {
  disciplines: ServiceDisciplineCard[];
}

export default function ServicesHorizontalExperience({ disciplines }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [maxTranslateX, setMaxTranslateX] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const count = disciplines.length;

  // Measure horizontal track width dynamically for exact scroll-to-glide mapping
  const measureTrack = useCallback(() => {
    if (!trackRef.current || !viewportRef.current) return;
    const totalTrackWidth = trackRef.current.scrollWidth;
    const visibleWidth = viewportRef.current.clientWidth;
    // Allow final card to settle nicely with right breathing margin
    const maxOffset = Math.max(0, totalTrackWidth - visibleWidth + 64);
    setMaxTranslateX(maxOffset);
  }, []);

  useEffect(() => {
    measureTrack();
    const ro = new ResizeObserver(() => measureTrack());
    if (trackRef.current) ro.observe(trackRef.current);
    if (viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener("resize", measureTrack);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureTrack);
    };
  }, [measureTrack, count]);

  // Vertical scroll mapped cleanly to horizontal translation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.22,
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -maxTranslateX]);

  // Track active slide index live as the user scrolls vertically
  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      if (count <= 1) return;
      const idx = Math.min(count - 1, Math.max(0, Math.round(latest * (count - 1))));
      setActiveIndex(idx);
    });
  }, [scrollYProgress, count]);

  // Jump cleanly to any card via arrows or dots by scrolling the outer track vertically
  const scrollToSlide = (targetIdx: number) => {
    if (!containerRef.current || count <= 1) return;
    const clamped = Math.max(0, Math.min(count - 1, targetIdx));
    const rect = containerRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableDistance = containerRef.current.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) return;

    const targetY = sectionTop + (clamped / (count - 1)) * scrollableDistance;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const formatNum = (n: number) => (n < 10 ? `0${n}` : `${n}`);

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════════════
          DESKTOP: VERTICAL SCROLL → HORIZONTAL LUXURY EDITORIAL GLIDE (lg+)
         ═══════════════════════════════════════════════════════════════════════ */}
      <section
        ref={containerRef}
        className="hidden lg:block relative bg-[#FFF9F6]"
        style={{ height: `${Math.max(count * 75, 320)}vh` }}
      >
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden pt-16 sm:pt-20 pb-5">
          {/* Subtle Architectural Watermark Behind Track */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
            <span className="font-script text-[clamp(7rem,16vw,14rem)] text-[#942548]/[0.035] whitespace-nowrap leading-none">
              Two Fold Atelier
            </span>
          </div>

          {/* ─── 1. Top Editorial Header Row ─── */}
          <div className="relative z-10 max-w-[1440px] w-full mx-auto px-10 xl:px-14 flex items-end justify-between gap-8 shrink-0">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-[0.32em] text-[#942548] font-sans font-bold block">
                THE PRIVATE ATELIER REPERTOIRE
              </span>
              <h2 className="font-serif text-3xl xl:text-[2.75rem] font-semibold tracking-tight leading-tight text-[#200508]">
                NOT JUST SERVICES.{" "}
                <span className="italic font-normal text-[#942548]">EXPERIENCES.</span>
              </h2>
            </div>

            <div className="text-right max-w-sm pb-1">
              <p className="text-xs xl:text-sm text-black/75 font-medium font-sans leading-relaxed">
                Each ritual is crafted for a different chapter of your celebration — delivered privately to your door across Dubai.
              </p>
            </div>
          </div>

          {/* ─── 2. Horizontal Card Track Viewport ─── */}
          <div
            ref={viewportRef}
            className="relative z-10 w-full overflow-visible my-auto py-2 pl-10 xl:pl-14"
          >
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex items-stretch gap-8 xl:gap-12 w-max pr-24 will-change-transform"
            >
              {disciplines.map((item, idx) => {
                const isActive = idx === activeIndex;
                const displayLabels = item.labels.slice(0, 4);
                const extraCount = Math.max(0, item.labels.length - 4);

                return (
                  <article
                    key={item.slug}
                    className={`group relative w-[76vw] max-w-[920px] h-[48vh] min-h-[340px] max-h-[420px] shrink-0 rounded-[4px] border-0 bg-white p-5 xl:p-6 grid grid-cols-12 gap-7 xl:gap-9 items-center transition-all duration-500 ${
                      isActive
                        ? "shadow-[0_20px_60px_rgba(148,37,72,0.12)] ring-1 ring-[#942548]/15"
                        : "shadow-[0_10px_30px_rgba(148,37,72,0.06)] opacity-90"
                    }`}
                  >
                    {/* Left Photo Pane (6 cols) */}
                    <Link
                      href={`/services/${item.slug}`}
                      className="col-span-6 relative h-full w-full rounded-[4px] overflow-hidden bg-[#FDE2E8] block"
                    >
                      <Image
                        src={toMediaUrl(
                          item.heroImage,
                          "/media/luxury_bridal_makeup_application_hero.webp"
                        )}
                        alt={item.name}
                        fill
                        priority={idx < 3}
                        sizes="(max-width: 1440px) 42vw, 500px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#200508]/40 via-transparent to-transparent pointer-events-none" />

                      {item.priceRange && (
                        <span className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-xs text-[#942548] px-3 py-1 rounded-[4px] text-[10px] uppercase tracking-[0.2em] font-sans font-bold shadow-sm">
                          {item.priceRange}
                        </span>
                      )}

                      <span className="absolute bottom-3.5 left-3.5 bg-[#942548]/90 backdrop-blur-xs text-white px-3 py-1 rounded-[4px] text-[10px] uppercase tracking-[0.2em] font-sans font-semibold">
                        {item.serviceCount > 0
                          ? `${item.serviceCount} Curated Treatments`
                          : "Mobile Home Service"}
                      </span>
                    </Link>

                    {/* Right Editorial Copy Pane (6 cols) */}
                    <div className="col-span-6 flex flex-col justify-between h-full py-1 pr-2">
                      <div className="space-y-3">
                        {/* Number + Subtitle */}
                        <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.26em] font-sans font-bold text-[#942548]">
                          <span>{formatNum(idx + 1)}</span>
                          <span className="w-5 h-px bg-[#942548]/40" />
                          <span className="text-[#942548]/85 truncate">
                            {item.tagline || "SIGNATURE DISCIPLINE"}
                          </span>
                        </div>

                        {/* Large Serif Title */}
                        <h3 className="font-serif text-2xl xl:text-3xl font-semibold text-[#200508] uppercase tracking-tight leading-snug">
                          {item.name}
                        </h3>

                        {/* Description */}
                        <p className="text-xs xl:text-sm text-black/75 font-medium font-sans leading-relaxed line-clamp-3">
                          {item.description}
                        </p>

                        {/* Curated Ritual Badges */}
                        {displayLabels.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {displayLabels.map((lbl, lIdx) => (
                              <span
                                key={lIdx}
                                className="px-2.5 py-1 rounded-[4px] bg-[#FFF5F7] text-[11px] font-sans font-semibold text-[#942548]"
                              >
                                {lbl}
                              </span>
                            ))}
                            {extraCount > 0 && (
                              <span className="px-2.5 py-1 rounded-[4px] bg-[#FFF9F6] text-[11px] font-sans font-semibold text-black/60">
                                +{extraCount} more
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Bottom Action Links */}
                      <div className="pt-3 border-t border-[#942548]/10 flex items-center justify-between gap-4">
                        <Link
                          href={`/services/${item.slug}`}
                          className="group/link inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-sans font-bold text-[#942548] hover:text-[#68141b] transition-colors"
                        >
                          <span className="w-7 h-7 rounded-full border border-[#942548]/35 flex items-center justify-center group-hover/link:bg-[#942548] group-hover/link:text-white group-hover/link:border-[#942548] transition-all">
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                          <span>View Details</span>
                        </Link>

                        <Link
                          href={`/book?category=${encodeURIComponent(item.name)}`}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#942548] text-white text-[10px] uppercase tracking-[0.2em] font-sans font-semibold hover:bg-[#68141b] transition-all shadow-sm"
                        >
                          <span>Book Ritual</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </div>

          {/* ─── 3. Bottom Architectural Control Bar ─── */}
          <div className="relative z-10 max-w-[1440px] w-full mx-auto px-10 xl:px-14 flex items-center justify-between gap-6 shrink-0">
            {/* Left: Interactive Segment Pills */}
            <div className="flex items-center gap-2">
              {disciplines.map((d, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={d.slug}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Jump to ${d.name}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-10 bg-[#942548]"
                        : "w-2 bg-[#942548]/25 hover:bg-[#942548]/55"
                    }`}
                  />
                );
              })}
              <span className="ml-3 text-[10px] uppercase tracking-[0.22em] font-sans font-semibold text-black/45">
                Scroll to explore
              </span>
            </div>

            {/* Center: Live Collection Counter */}
            <div className="text-[11px] uppercase tracking-[0.28em] font-sans font-bold text-[#942548] tabular-nums">
              ATELIER COLLECTION &nbsp;·&nbsp; {formatNum(activeIndex + 1)} / {formatNum(count)}
            </div>

            {/* Right: Prev / Next Circular Buttons */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous Discipline"
                className="w-9 h-9 rounded-full border border-[#942548]/25 bg-white text-[#942548] flex items-center justify-center hover:bg-[#FDE2E8] disabled:opacity-35 disabled:cursor-not-allowed transition-all shadow-xs cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex === count - 1}
                aria-label="Next Discipline"
                className="w-9 h-9 rounded-full border border-[#942548]/25 bg-white text-[#942548] flex items-center justify-center hover:bg-[#FDE2E8] disabled:opacity-35 disabled:cursor-not-allowed transition-all shadow-xs cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          MOBILE & TABLET (< lg): SMOOTH HORIZONTAL SWIPE CARDS
         ═══════════════════════════════════════════════════════════════════════ */}
      <section className="lg:hidden pt-12 pb-16 px-5 bg-[#FFF9F6] space-y-6">
        <div className="space-y-1.5 text-left">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#942548] font-sans font-bold block">
            THE PRIVATE ATELIER REPERTOIRE
          </span>
          <h2 className="font-serif text-3xl font-semibold tracking-tight leading-tight text-[#200508]">
            NOT JUST SERVICES.{" "}
            <span className="italic font-normal text-[#942548]">EXPERIENCES.</span>
          </h2>
          <p className="text-xs text-black/75 font-medium font-sans leading-relaxed">
            Swipe through our curated beauty disciplines delivered privately to your door across Dubai.
          </p>
        </div>

        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-5 px-5 scrollbar-none">
          {disciplines.map((item, idx) => (
            <article
              key={item.slug}
              className="w-[86vw] sm:w-[70vw] shrink-0 snap-center rounded-[4px] border-0 bg-white shadow-lg overflow-hidden flex flex-col"
            >
              <Link
                href={`/services/${item.slug}`}
                className="relative aspect-[4/3] w-full bg-[#FDE2E8] block overflow-hidden"
              >
                <Image
                  src={toMediaUrl(
                    item.heroImage,
                    "/media/luxury_bridal_makeup_application_hero.webp"
                  )}
                  alt={item.name}
                  fill
                  sizes="86vw"
                  className="object-cover"
                />
                {item.priceRange && (
                  <span className="absolute top-3 left-3 bg-white/95 text-[#942548] px-3 py-1 rounded-[4px] text-[10px] uppercase tracking-wider font-sans font-bold">
                    {item.priceRange}
                  </span>
                )}
              </Link>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#942548] font-sans font-bold block">
                    {formatNum(idx + 1)} — {item.tagline || "DISCIPLINE"}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#200508] uppercase leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-xs text-black/75 font-medium font-sans leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#942548]/10 flex items-center justify-between">
                  <Link
                    href={`/services/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] font-sans font-bold text-[#942548]"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                    <span>View Details</span>
                  </Link>
                  <Link
                    href={`/book?category=${encodeURIComponent(item.name)}`}
                    className="px-4 py-2 rounded-full bg-[#942548] text-white text-[10px] uppercase tracking-wider font-sans font-semibold"
                  >
                    Book
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
