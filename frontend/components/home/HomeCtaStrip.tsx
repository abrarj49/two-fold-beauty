"use client";

import Image from "next/image";
import Link from "next/link";
import { IconArrowRight } from "@/components/icons/SalonIcons";

export default function HomeCtaStrip() {
  const photos = [
    "/media/luxury_bridal_makeup_application_hero.webp",
    "/media/bridal_hair_styling_updo.webp",
    "/media/arabic_bridal_henna_design.webp",
    "/media/nails_manicure_pedicure_hero.webp",
    "/media/facial_treatment_home_spa_hero.webp",
    "/media/natural_elegant_bridal_makeup.webp",
  ];

  return (
    <section className="py-24 bg-[var(--bg-soft)] overflow-hidden">
      {/* ─── Top Callout ─── */}
      <div className="max-w-4xl mx-auto px-6 text-center space-y-5 pb-14">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] font-sans font-semibold block">
          YOUR PRIVATE APPOINTMENT
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-[var(--primary)] tracking-tight">
          Ready to Elevate Your <br />
          <span className="italic font-normal">Beauty</span> Experience?
        </h2>
        <p className="text-xs sm:text-sm text-[var(--ink-soft)] font-sans font-light max-w-lg mx-auto">
          Reserve your mobile session in under two minutes. We confirm immediately via WhatsApp with verified artist details and consultation notes.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/book"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[var(--primary)] text-[var(--primary-ink)] text-xs uppercase tracking-widest font-semibold hover:bg-[var(--primary-hover)] transition-all shadow-md"
          >
            <span>Book Your Look</span>
            <IconArrowRight size={14} />
          </Link>
          <a
            href="https://wa.me/971501234567"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[var(--surface)] text-[var(--primary)] text-xs uppercase tracking-widest font-semibold hover:bg-[var(--bg)] transition-all shadow-sm"
          >
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* ─── Bottom Continuous Marquee Photo Strip (Makeupy Reference #9) ─── */}
      <div className="marquee">
        <div className="marquee__track">
          {Array.from({ length: 3 }).map((_, repeatIdx) => (
            <div key={repeatIdx} className="inline-flex items-center gap-4">
              {photos.map((src, idx) => (
                <div
                  key={idx}
                  className="relative w-56 sm:w-72 aspect-[4/5] rounded-[4px] overflow-hidden bg-[var(--surface)] shrink-0 shadow-sm"
                >
                  <Image
                    src={src}
                    alt="Two Fold Beauty Salon Gallery"
                    fill
                    sizes="300px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

