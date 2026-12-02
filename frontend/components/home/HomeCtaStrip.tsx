"use client";

import Image from "next/image";
import Link from "next/link";
import { IconArrowRight, IconWhatsApp } from "@/components/icons/SalonIcons";

interface HomeCtaStripProps {
  scriptWord?: string;
  eyebrow?: string;
  titleBefore?: string;
  titleItalic?: string;
  titleAfter?: string;
  description?: string;
  bgClass?: string;
}

export default function HomeCtaStrip({
  scriptWord = "Book Today",
  eyebrow = "PRIVATE MOBILE ATELIER · DUBAI",
  titleBefore = "Ready to Experience ",
  titleItalic = "Two Fold",
  titleAfter = " Luxury?",
  description = "Book your at-home beauty appointment online in under 2 minutes, or message our concierge desk directly on WhatsApp for bridal trials, group pampering, and hotel suite visits.",
  bgClass = "bg-[#FFF5F7]",
}: HomeCtaStripProps) {
  return (
    <section className={`py-16 sm:py-20 px-6 sm:px-10 ${bgClass} overflow-hidden`}>
      <div className="max-w-[var(--max-w)] mx-auto rounded-[4px] bg-[#942548] text-white shadow-[0_24px_70px_rgba(148,37,72,0.25)] overflow-hidden border-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* ─── Left: Makeup Artist Photo Fading into Dark Pink (5 cols) ─── */}
          <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:h-[430px] bg-[#731934]">
            <Image
              src="/media/luxury_bridal_makeup_application_hero.webp"
              alt="Two Fold Beauty Salon Private Mobile Appointment"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#942548]/20 to-[#942548] hidden lg:block" />
          </div>

          {/* ─── Right: Ghost Script + Headline + White Pill CTA (7 cols) ─── */}
          <div className="lg:col-span-7 p-8 sm:p-14 relative space-y-4">
            {/* Ghost script watermark behind headline */}
            <div className="absolute -top-6 left-8 sm:left-14 select-none pointer-events-none opacity-20">
              <span className="font-script text-[clamp(4.5rem,10vw,8rem)] text-[#FDE2E8] leading-none block">
                {scriptWord}
              </span>
            </div>

            <div className="relative z-10 space-y-3">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#FDE2E8] font-sans font-bold block">
                {eyebrow}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium sm:font-semibold text-white tracking-tight leading-tight">
                {titleBefore}
                <span className="italic font-normal text-[#FDE2E8]">{titleItalic}</span>
                {titleAfter}
              </h3>
              <p className="text-xs sm:text-sm text-white/90 font-sans leading-relaxed font-normal max-w-lg">
                {description}
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                {/* Solid Filled White Pill Button */}
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-[#942548] text-xs uppercase tracking-widest font-semibold hover:bg-[#FDE2E8] transition-all shadow-md"
                >
                  <span className="font-semibold tracking-wider">Book Appointment</span>
                  <IconArrowRight size={14} />
                </Link>

                {/* Direct WhatsApp Concierge Link */}
                <a
                  href="https://wa.me/971527605106?text=Hello%20Two%20Fold%20Beauty%2C%20I%20would%20like%20to%20book%20a%20private%20home%20appointment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 text-white text-xs uppercase tracking-widest font-semibold hover:bg-white/20 transition-all backdrop-blur-xs"
                >
                  <IconWhatsApp size={15} />
                  <span className="font-semibold tracking-wider">Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
