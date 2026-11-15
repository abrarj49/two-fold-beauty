"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomeStory() {
  return (
    <section className="py-24 sm:py-36 px-6 sm:px-10 bg-[var(--primary)] text-[var(--primary-ink)] overflow-hidden">
      <div className="max-w-[var(--max-w)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* ─── Left Image: Arch Shape (Top rounded, bottom 4px) ─── */}
        <div className="lg:col-span-3 flex justify-center lg:justify-start">
          <div className="relative w-56 sm:w-64 aspect-[3/4] rounded-t-full rounded-b-[4px] overflow-hidden shadow-2xl bg-[var(--primary-hover)]">
            <Image
              src="/media/bridal_updo_hairstyle_portfolio.webp"
              alt="Two Fold Bridal Artistry"
              fill
              sizes="280px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary)]/60 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        {/* ─── Centre Narrative: Script Word + Uppercase Serif + Stats (6 cols) ─── */}
        <div className="lg:col-span-6 text-center space-y-6">
          {/* Tiny script word "story" overlapping heading */}
          <div className="relative flex justify-center -mb-6 select-none pointer-events-none">
            <span className="font-script text-[clamp(3.5rem,8vw,5.5rem)] text-[var(--script-on-dark)] leading-none block">
              story
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-light uppercase tracking-wider text-[var(--primary-ink)] leading-tight">
            Passion For Perfection
          </h2>

          <p className="text-xs sm:text-sm text-[var(--primary-ink)]/80 font-sans leading-relaxed font-light max-w-lg mx-auto">
            From royal ballrooms at the Burj Al Arab to private penthouses on Palm Jumeirah, Two Fold was created to honour every woman’s individual beauty with unhurried devotion, medical-grade hygiene, and Parisian cosmetic artistry.
          </p>

          {/* Two Big Stat Numbers in Champagne Serif (Reference #6) */}
          <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[var(--primary-ink)]/15 max-w-md mx-auto">
            <div className="text-center">
              <span className="font-serif text-4xl sm:text-5xl font-light text-[var(--accent-2)] block leading-none">
                120+
              </span>
              <span className="text-[10px] uppercase tracking-[0.24em] text-[var(--primary-ink)]/70 font-sans font-semibold mt-2 block">
                Royal Ceremonies
              </span>
            </div>

            <div className="text-center border-l border-[var(--primary-ink)]/15">
              <span className="font-serif text-4xl sm:text-5xl font-light text-[var(--accent-2)] block leading-none">
                800+
              </span>
              <span className="text-[10px] uppercase tracking-[0.24em] text-[var(--primary-ink)]/70 font-sans font-semibold mt-2 block">
                Brides Pampered
              </span>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--accent-2)] text-[var(--primary)] text-xs uppercase tracking-widest font-semibold hover:bg-[var(--accent)] transition-colors"
            >
              <span>Discover Our Heritage</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* ─── Right Image: Leaf-Corner Shape (Top-right & bottom-left curves) ─── */}
        <div className="lg:col-span-3 flex justify-center lg:justify-end">
          <div className="relative w-56 sm:w-64 aspect-[3/4] rounded-tl-[80px] rounded-br-[80px] rounded-tr-[4px] rounded-bl-[4px] overflow-hidden shadow-2xl bg-[var(--primary-hover)]">
            <Image
              src="/media/arabic_bridal_henna_design.webp"
              alt="Intricate Henna Design"
              fill
              sizes="280px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary)]/60 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
