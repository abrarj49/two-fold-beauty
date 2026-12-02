"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, animate } from "framer-motion";
import { IconArrowRight, IconChevronLeft, IconChevronRight } from "@/components/icons/SalonIcons";
import { MotionReveal } from "@/components/motion/MotionReveal";

export default function HomeBeforeAfter() {
  const [sliderPos, setSliderPos] = useState(15);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const hasAnimated = useRef(false);
  const isInView = useInView(containerRef, { once: true, margin: "-60px" });

  useEffect(() => {
    if (isInView && !hasAnimated.current && !isDragging.current) {
      hasAnimated.current = true;
      const controls = animate(15, 50, {
        duration: 1.3,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => {
          if (!isDragging.current) {
            setSliderPos(latest);
          }
        },
      });
      return () => controls.stop();
    }
  }, [isInView]);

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
    <section className="relative py-14 sm:py-18 px-6 sm:px-10 bg-[var(--bg-soft)] overflow-hidden">
      <div className="relative z-10 max-w-[var(--max-w)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* ─── Left: Before/After Interactive Slider Card (7 cols, 4px radius, NO BORDER) ─── */}
        <MotionReveal direction="left" className="lg:col-span-7">
          <div
            ref={containerRef}
            onMouseDown={() => (isDragging.current = true)}
            onMouseUp={() => (isDragging.current = false)}
            onMouseLeave={() => (isDragging.current = false)}
            onMouseMove={onMouseMove}
            onTouchStart={() => (isDragging.current = true)}
            onTouchEnd={() => (isDragging.current = false)}
            onTouchMove={onTouchMove}
            className="card-v3 relative aspect-[4/3] overflow-hidden select-none cursor-ew-resize shadow-[0_20px_50px_rgba(148,37,72,0.12)] bg-[var(--surface)] border-0"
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
              <span className="absolute bottom-4 right-4 z-10 text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-[4px] bg-[var(--primary)] text-white font-sans font-semibold">
                AFTER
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
                BEFORE
              </span>
            </div>

            {/* Divider Line & Circular White Drag Handle */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white z-20 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-[var(--primary)] flex items-center justify-center shadow-lg pointer-events-auto cursor-ew-resize hover:scale-110 transition-transform">
                <IconChevronLeft size={14} className="-mr-0.5" />
                <IconChevronRight size={14} />
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* ─── Right: Editorial Description & CTA (5 cols) ─── */}
        <MotionReveal direction="right" delay={0.2} className="lg:col-span-5 space-y-6">
          <span className="text-[10px] uppercase tracking-[0.28em] text-[var(--accent)] font-sans font-bold block">
            REAL RESULTS
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[var(--primary)] tracking-tight leading-tight">
            See The Real <br />
            <span className="italic font-normal">Transformation</span>
          </h2>

          <p className="text-xs sm:text-sm text-black font-medium font-sans leading-relaxed">
            We enhance your natural beauty with clean, radiant makeup tailored to your skin tone and event style. Look and feel your best all day long.
          </p>

          <div className="space-y-2 pt-2 text-xs font-sans text-[var(--ink)]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              <span>Free hydrating skin prep before makeup application</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              <span>Lightweight individual lashes for natural volume</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              <span>16-hour sweat-resistant, tear-proof finish guaranteed</span>
            </div>
          </div>

          <div className="pt-4">
            <Link
              href="/gallery"
              className="btn-pill inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[var(--primary)] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[var(--primary-hover)] transition-all shadow-md"
            >
              <span>View More Transformations</span>
              <IconArrowRight size={14} />
            </Link>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
