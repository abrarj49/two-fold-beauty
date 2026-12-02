"use client";

import Link from "next/link";
import { IconArrowRight, IconCheckAtelier, IconSparkle } from "@/components/icons/SalonIcons";
import { MotionReveal, StaggerContainer, StaggerItem } from "@/components/motion/MotionReveal";
import SectionLabel from "@/components/ui/SectionLabel";

const packages = [
  {
    id: "pkg-1",
    name: "Bridal Platinum",
    subtitle: "Full Wedding Ceremony",
    price: 3000,
    popular: true,
    features: [
      "Full bridal makeup with trial session",
      "Bridal hair styling & veil/crown fixing",
      "Full hands & feet bridal henna",
      "Complimentary makeup for Mother of Bride",
      "Full-day priority artist support",
    ],
  },
  {
    id: "pkg-2",
    name: "Bridal Gold",
    subtitle: "Classic Ceremony Look",
    price: 2200,
    popular: false,
    features: [
      "HD bridal makeup with pre-trial",
      "Bridal hair styling & textured updo",
      "Bridal floral henna for hands",
      "Luxury eyelash application & touch-up kit",
    ],
  },
  {
    id: "pkg-3",
    name: "Party Glam Duo",
    subtitle: "Special Celebrations",
    price: 650,
    popular: false,
    features: [
      "Party glam makeup of your choice",
      "Hollywood curls or modern blowout",
      "Complimentary strip lashes",
      "Setting spray for 12hr longevity",
    ],
  },
  {
    id: "pkg-4",
    name: "Bridal Henna Exclusive",
    subtitle: "Organic Dark Stain",
    price: 500,
    popular: false,
    features: [
      "Intricate bridal mandalas on both hands",
      "Matching intricate feet henna",
      "100% natural organic henna paste",
      "Aftercare essential balm for deep dark stain",
    ],
  },
];

export default function PackagesTeaser() {
  return (
    <section className="py-14 sm:py-18 px-6 sm:px-10 bg-[#FBF1EE] relative">
      <div className="relative z-10 max-w-[var(--max-w)] mx-auto">
        {/* Header */}
        <MotionReveal className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-14">
          <SectionLabel text="Curated Bundles" alignment="center" />
          <h2 className="font-serif text-3xl sm:text-5xl font-medium sm:font-semibold text-[#942548] tracking-tight">
            Beauty Packages & <span className="italic font-normal">Pricing</span>
          </h2>
          <div className="pt-2 flex items-center justify-center gap-2 text-xs sm:text-sm text-[#942548] font-sans font-semibold">
            <IconSparkle size={14} className="text-[#942548] shrink-0" />
            <span>All packages include sanitized single-use kits & free bridal consultations.</span>
          </div>
        </MotionReveal>

        {/* 4 Cards Grid - Hover turns Dark Pink (#942548) with White Text */}
        <StaggerContainer staggerChildren={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {packages.map((pkg) => {
            const isFeatured = pkg.popular;

            return (
              <StaggerItem key={pkg.id} className="flex flex-col">
                <div
                  className={`group relative flex flex-col justify-between p-7 sm:p-8 rounded-[4px] border-0 flex-1 transition-all duration-300 ${isFeatured
                    ? "bg-[#942548] text-white shadow-2xl shadow-[#942548]/25 lg:-translate-y-2 hover:lg:-translate-y-3"
                    : "bg-white text-[#2A0A0D] shadow-md hover:bg-[#942548] hover:text-white hover:shadow-2xl hover:shadow-[#942548]/20 hover:lg:-translate-y-1.5"
                    }`}
                >
                  {/* Badge */}
                  {isFeatured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FDE2E8] text-[#942548] text-[9px] uppercase tracking-[0.2em] font-sans font-bold px-3.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm whitespace-nowrap">
                      <IconSparkle size={10} />
                      <span>Most Popular</span>
                    </div>
                  )}

                  <div>
                    {/* Subtitle */}
                    <span className={`text-[11px] uppercase tracking-[0.22em] font-sans font-bold block mb-1.5 transition-colors ${isFeatured ? "text-[#FDE2E8]" : "text-[#942548]/80 group-hover:text-[#FDE2E8]"
                      }`}>
                      {pkg.subtitle}
                    </span>

                    {/* Title */}
                    <h3 className={`font-serif text-2xl sm:text-[26px] font-semibold leading-snug mb-3 transition-colors ${isFeatured ? "text-white" : "text-[#942548] group-hover:text-white"
                      }`}>
                      {pkg.name}
                    </h3>

                    {/* Price */}
                    <div className="flex items-baseline gap-1.5 pb-5">
                      <span className="text-xs uppercase font-sans tracking-widest opacity-80 font-semibold">
                        AED
                      </span>
                      <span className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">
                        {pkg.price.toLocaleString()}
                      </span>
                    </div>

                    {/* Features List */}
                    <ul className="space-y-3 py-4 border-t border-current/15">
                      {pkg.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] font-sans font-medium leading-relaxed"
                        >
                          <span className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors ${isFeatured
                            ? "bg-white/20 text-white"
                            : "bg-[#FBF1EE] text-[#942548] group-hover:bg-white/20 group-hover:text-white"
                            }`}>
                            <IconCheckAtelier size={10} strokeWidth={2.4} />
                          </span>
                          <span className={isFeatured ? "text-white/95" : "text-black group-hover:text-white/95"}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Button - on group hover it becomes white background with dark pink text */}
                  <div className="pt-6">
                    <Link
                      href={`/book?package=${encodeURIComponent(pkg.name)}`}
                      className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full text-xs font-sans tracking-widest uppercase font-semibold transition-all ${isFeatured
                        ? "bg-white text-[#942548] hover:bg-[#FBF1EE] shadow-sm"
                        : "bg-[#942548] text-white group-hover:bg-white group-hover:text-[#942548] shadow-sm"
                        }`}
                    >
                      <span>Reserve Package</span>
                      <IconArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
