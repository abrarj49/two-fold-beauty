"use client";

import Image from "next/image";
import Link from "next/link";
import { IconArrowRight } from "@/components/icons/SalonIcons";

export default function HomeOfferBanner() {
  return (
    <section className="py-20 px-6 sm:px-10 bg-[#FFF5F7] overflow-hidden">
      <div className="max-w-[var(--max-w)] mx-auto rounded-[4px] bg-[#942548] text-white shadow-[0_24px_70px_rgba(148,37,72,0.25)] overflow-hidden border-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* ─── Left: Photo of Subject (5 cols) ─── */}
          <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:h-[430px] bg-[#731934]">
            <Image
              src="/media/luxury_bridal_makeup_application_hero.webp"
              alt="Exclusive Seasonal Atelier Voucher"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#942548]/20 to-[#942548] hidden lg:block" />
          </div>

          {/* ─── Right: Ghost Script + Headline + Filled Pill CTA (7 cols) ─── */}
          <div className="lg:col-span-7 p-8 sm:p-14 relative space-y-4">
            {/* Ghost script word behind headline */}
            <div className="absolute -top-6 left-8 sm:left-14 select-none pointer-events-none opacity-20">
              <span className="font-script text-[clamp(4.5rem,10vw,8rem)] text-[#FDE2E8] leading-none block">
                Privé Refresh
              </span>
            </div>

            <div className="relative z-10 space-y-3">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#FDE2E8] font-sans font-bold block">
                LIMITED ATELIER PRIVILEGE
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium sm:font-semibold text-white tracking-tight">
                Receive Your <span className="italic font-normal text-[#FDE2E8]">AED 150</span> Welcome Gift
              </h3>
              <p className="text-xs sm:text-sm text-white/90 font-sans leading-relaxed font-normal max-w-lg">
                Complimentary voucher applied instantly toward any mobile bridal glam, hair styling, or restorative pamper package across Dubai.
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                {/* Solid Filled White Pill Button */}
                <Link
                  href="/book?voucher=WELCOME150"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-[#942548] text-xs uppercase tracking-widest font-semibold hover:bg-[#FDE2E8] transition-all shadow-md"
                >
                  <span>Claim Your Voucher</span>
                  <IconArrowRight size={14} />
                </Link>
                <span className="text-[11px] text-[#FDE2E8]/90 font-medium font-sans">
                  Valid for new mobile bookings · 2026 Season
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

