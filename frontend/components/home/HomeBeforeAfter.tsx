"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { IconArrowRight, IconChevronLeft, IconChevronRight } from "@/components/icons/SalonIcons";

export default function HomeBeforeAfter() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percent);
  }, []);

  const onTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  return (
    <section className="py-24 sm:py-32 px-6 sm:px-10 bg-[var(--bg-soft)] overflow-hidden">
      <div className="max-w-[var(--max-w)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* ─── Left: Before/After Interactive Slider Card (7 cols, 4px radius, NO BORDER) ─── */}
        <div className="lg:col-span-7">
          <div
            ref={containerRef}
            onMouseDown={() => (isDragging.current = true)}
            onMouseUp={() => (isDragging.current = false)}
            onMouseLeave={() => (isDragging.current = false)}
            onMouseMove={onMouseMove}
            onTouchMove={onTouchMove}
            className="relative aspect-[4/3] rounded-[4px] overflow-hidden select-none cursor-ew-resize shadow-[0_20px_50px_rgba(0,0,0,0.1)] bg-[var(--surface)] border-0"
          >
            {/* After Image (Full width base) */}
            <div className="absolute inset-0">
              <Image
                src="/media/bridal_after_transformation.jpg"
                alt="After Couture Transformation"
                fill
                sizes="(max-width: 1024px) 100vw, 700px"
                className="object-cover"
              />
              <span className="absolute bottom-4 right-4 z-10 text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-[4px] bg-[var(--primary)] text-[var(--primary-ink)] font-sans font-semibold">
                IMAGE AFTER
              </span>
            </div>

            {/* Before Image (Clipped layer) */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <Image
                src="/media/bridal_before_transformation.jpg"
                alt="Before Natural Consultation"
                fill
                sizes="(max-width: 1024px) 100vw, 700px"
                className="object-cover"
              />
              <span className="absolute bottom-4 left-4 z-10 text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-[4px] bg-[var(--surface)] text-[var(--primary)] font-sans font-semibold shadow-sm">
                IMAGE BEFORE
              </span>
            </div>

            {/* Divider Line & Circular White Drag Handle (Reference #4) */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white z-20 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-[var(--primary)] flex items-center justify-center shadow-lg pointer-events-auto cursor-ew-resize">
                <IconChevronLeft size={14} className="-mr-0.5" />
                <IconChevronRight size={14} />
              </div>
            </div>
          </div>
        </div>

        {/* ─── Right: Editorial Description & CTA (5 cols) ─── */}
        <div className="lg:col-span-5 space-y-6">
          <span className="text-[10px] uppercase tracking-[0.28em] text-[var(--accent)] font-sans font-semibold block">
            THE ART OF METAMORPHOSIS
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[var(--primary)] tracking-tight leading-tight">
            Visible Couture <br />
            <span className="italic font-normal">Transformation</span>
          </h2>

          <p className="text-xs sm:text-sm text-[var(--ink-soft)] font-sans leading-relaxed font-light">
            We don’t mask your features—we illuminate your innate bone structure, skin luminosity, and eye contour. Every look is customized to your face shape, wedding gown fabrics, and ceremony lighting.
          </p>

          <div className="space-y-2 pt-2 text-xs font-sans text-[var(--ink)]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              <span>Complimentary skin prep with European hyaluronic serums</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              <span>Individual feather lash placement for weightless comfort</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              <span>16-hour sweat-resistant, tear-proof hold guaranteed</span>
            </div>
          </div>

          <div className="pt-4">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[var(--primary)] text-[var(--primary-ink)] text-xs uppercase tracking-widest font-semibold hover:bg-[var(--primary-hover)] transition-all"
            >
              <span>Explore Full Portfolio</span>
              <IconArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

