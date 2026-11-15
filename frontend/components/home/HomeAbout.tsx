"use client";

import Link from "next/link";
import Image from "next/image";
import { IconArrowRight, IconSparkle } from "@/components/icons/SalonIcons";

export default function HomeAbout() {
  return (
    <section className="py-24 sm:py-32 px-6 sm:px-10 bg-[var(--bg)] overflow-hidden">
      <div className="max-w-[var(--max-w)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* ─── Left Column: Statement & Narrative (6 cols) ─── */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-soft)] text-[10px] uppercase tracking-[0.26em] text-[var(--primary)] font-sans font-semibold">
            <IconSparkle size={12} className="text-[var(--accent)]" />
            <span>ABOUT TWO FOLD</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-[var(--primary)] tracking-tight leading-[1.12]">
            An unhurried vision of <br />
            <span className="italic font-normal text-[var(--accent)]">parlour</span> luxury.
          </h2>

          <p className="text-sm sm:text-base text-[var(--ink-soft)] font-sans leading-relaxed font-light max-w-xl">
            We believe true elegance requires time and personal attention. Founded in Dubai, Two Fold transports the calm sanctuary of a private atelier directly to your suite, villa, or residence. No bustling waiting rooms—only dedicated, couture artistry.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-4">
            {/* Experience Badge (Tonal fill, 4px radius, NO border) */}
            <div className="p-4 rounded-[4px] bg-[var(--surface)] shadow-sm">
              <span className="font-serif text-3xl sm:text-4xl text-[var(--primary)] font-light block leading-none">
                12+
              </span>
              <span className="text-[10px] uppercase tracking-wider text-[var(--ink-soft)] font-sans font-semibold mt-1 block">
                Years Master Artistry
              </span>
            </div>

            <div className="p-4 rounded-[4px] bg-[var(--surface)] shadow-sm">
              <span className="font-serif text-3xl sm:text-4xl text-[var(--primary)] font-light block leading-none">
                100%
              </span>
              <span className="text-[10px] uppercase tracking-wider text-[var(--ink-soft)] font-sans font-semibold mt-1 block">
                Private Mobile Care
              </span>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-sans text-[var(--primary)] font-semibold hover:underline"
            >
              <span>More About Our Story</span>
              <IconArrowRight size={14} className="text-[var(--accent)]" />
            </Link>
          </div>
        </div>

        {/* ─── Right Column: Overlapping Stacked Images (Arch + Leaf Corner Shapes) ─── */}
        <div className="lg:col-span-6 relative flex items-center justify-center min-h-[460px] sm:min-h-[520px]">
          {/* Main Portrait: Arch Shape (Top rounded, bottom 4px) */}
          <div className="relative w-64 sm:w-80 aspect-[3/4] rounded-t-full rounded-b-[4px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)] bg-[var(--bg-soft)] z-10">
            <Image
              src="/media/natural_elegant_bridal_makeup.webp"
              alt="Two Fold Master Artistry"
              fill
              sizes="350px"
              className="object-cover"
            />
          </div>

          {/* Secondary Stacked Image: Leaf-Corner Shape (Top-left & bottom-right large curves) */}
          <div className="absolute -bottom-6 -left-2 sm:bottom-0 sm:left-6 w-48 sm:w-60 aspect-square rounded-tl-[64px] rounded-br-[64px] rounded-tr-[4px] rounded-bl-[4px] overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.1)] bg-[var(--surface)] z-20 border-0">
            <Image
              src="/media/bridal_hair_styling_updo.webp"
              alt="Couture Hair Styling"
              fill
              sizes="240px"
              className="object-cover"
            />
          </div>

          {/* Tertiary Subtle Accent Card in Background */}
          <div className="absolute top-4 right-2 sm:right-6 w-36 sm:w-44 aspect-square rounded-tl-[4px] rounded-br-[4px] rounded-tr-[50px] rounded-bl-[50px] overflow-hidden opacity-85 shadow-sm bg-[var(--bg-soft)] z-0">
            <Image
              src="/media/arabic_bridal_henna_design.webp"
              alt="Organic Henna Artistry"
              fill
              sizes="180px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

