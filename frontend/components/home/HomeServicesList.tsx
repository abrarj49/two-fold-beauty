"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  IconArrowRight,
  IconSparkle,
  IconLipstick,
  IconShears,
  IconHennaBloom,
  IconNailPolish,
  IconFacialDrop,
} from "@/components/icons/SalonIcons";

interface ServiceItem {
  id: string;
  num: string;
  name: string;
  slug: string;
  tags: string[];
  priceFrom: string;
  image: string;
  desc: string;
}

const services: ServiceItem[] = [
  {
    id: "s1",
    num: "01",
    name: "Couture Bridal & Glamour Makeup",
    slug: "makeup",
    tags: ["Bridal Glam", "Photoshoot", "HD Airbrush"],
    priceFrom: "From AED 250",
    image: "/media/luxury_bridal_makeup_application_hero.webp",
    desc: "Long-lasting red-carpet formula tailored for evening celebrations and bridal photography.",
  },
  {
    id: "s2",
    num: "02",
    name: "Architectural Hair & Hollywood Waves",
    slug: "hair",
    tags: ["Hollywood Waves", "Textured Updos", "Veil Integration"],
    priceFrom: "From AED 200",
    image: "/media/bridal_hair_styling_updo.webp",
    desc: "Bespoke styling with thermal hold, diamond shine mist, and delicate veil setting.",
  },
  {
    id: "s3",
    num: "03",
    name: "Intricate Arabic & Bridal Henna",
    slug: "henna",
    tags: ["Dark Stain Organic", "Mandalas", "Wrist Cuffs"],
    priceFrom: "From AED 200",
    image: "/media/arabic_bridal_henna_design.webp",
    desc: "Fresh organic henna paste yielding deep mahogany stains with fine floral and geometric geometry.",
  },
  {
    id: "s4",
    num: "04",
    name: "Russian Gel Manicure & Luxury Pedicure",
    slug: "manicure-pedicure",
    tags: ["Russian Technique", "Builder Gel", "Spa Foot Care"],
    priceFrom: "From AED 120",
    image: "/media/nails_manicure_pedicure_hero.webp",
    desc: "Precision cuticle cleanup, reinforced builder gel extensions, and therapeutic foot massage.",
  },
  {
    id: "s5",
    num: "05",
    name: "Hydra-Glow Facial & Lymphatic Sculpt",
    slug: "facial",
    tags: ["Hydra Cleanse", "Deep Hydration", "Lifting Massage"],
    priceFrom: "From AED 180",
    image: "/media/facial_treatment_home_spa_hero.webp",
    desc: "Deep vacuum pore cleansing, antioxidant serums, and sculpting facial lymphatic drainage.",
  },
  {
    id: "s6",
    num: "06",
    name: "Silk Waxing & Brow Architecture",
    slug: "waxing-threading",
    tags: ["Fruit Wax", "Precision Threading", "Sensitive Skin"],
    priceFrom: "From AED 150",
    image: "/media/waxing_home_service_hero.webp",
    desc: "Hygienic single-use fruit waxing and organic cotton thread contouring.",
  },
];

export default function HomeServicesList() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeService = services[activeIdx];

  return (
    <section className="py-24 sm:py-32 px-6 sm:px-10 bg-[var(--bg-soft)]">
      <div className="max-w-[var(--max-w)] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
          <div>
            <span className="text-[10px] uppercase tracking-[0.28em] text-[var(--accent)] font-sans font-semibold block mb-2">
              DISCIPLINES OF CARE
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-[var(--primary)] tracking-tight">
              Bespoke Parlour <span className="italic">Services</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-sans text-[var(--primary)] font-semibold hover:underline"
          >
            <span>View All Services</span>
            <IconArrowRight size={14} className="text-[var(--accent)]" />
          </Link>
        </div>

        {/* ─── Main Content Grid: Rows on Left, Hovered Image Swap on Right ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Interactive Service Rows (7 cols) */}
          <div className="lg:col-span-7 space-y-2">
            {services.map((svc, idx) => {
              const isActive = idx === activeIdx;

              return (
                <div
                  key={svc.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`p-5 sm:p-6 rounded-[4px] transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[var(--surface)] text-[var(--primary)] shadow-[0_8px_24px_rgba(0,0,0,0.04)]"
                      : "bg-transparent text-[var(--ink)] hover:bg-[var(--surface)]/50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-serif text-sm text-[var(--accent)] font-light">
                        {svc.num}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-normal">
                        {svc.name}
                      </h3>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="hidden sm:inline-block text-xs font-sans font-medium text-[var(--ink-soft)]">
                        {svc.priceFrom}
                      </span>
                      <Link
                        href={`/services/${svc.slug}`}
                        aria-label={`Explore ${svc.name}`}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                          isActive
                            ? "bg-[var(--primary)] text-white"
                            : "bg-[var(--bg-soft)] text-[var(--ink)]"
                        }`}
                      >
                        <IconArrowRight size={13} />
                      </Link>
                    </div>
                  </div>

                  {/* Tags & Short Copy */}
                  <div className="pt-2 pl-8 sm:pl-10">
                    <div className="flex flex-wrap gap-2 mb-2">
                      {svc.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-0.5 rounded-full bg-[var(--bg-soft)] text-[var(--ink-soft)] text-[10px] font-sans font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {isActive && (
                      <p className="text-xs text-[var(--ink-soft)] font-sans line-clamp-2 max-w-lg">
                        {svc.desc}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Photo Preview (5 cols, 4px radius, NO border) */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 hidden lg:block">
            <div className="relative aspect-[4/3] rounded-[4px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] bg-[var(--surface)]">
              <Image
                src={activeService.image}
                alt={activeService.name}
                fill
                sizes="500px"
                className="object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/80 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[10px] uppercase tracking-widest text-[var(--accent-2)] font-sans font-semibold block mb-1">
                  ATELIER RITUAL {activeService.num}
                </span>
                <h4 className="font-serif text-2xl font-light text-white">
                  {activeService.name}
                </h4>
                <p className="text-xs text-white/80 font-sans mt-1">
                  {activeService.priceFrom} · Mobile Suite Service
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

