"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IconArrowRight } from "@/components/icons/SalonIcons";
import { MotionReveal, StaggerContainer, StaggerItem } from "@/components/motion/MotionReveal";

const services = [
  {
    id: "s1",
    num: "01",
    name: "Bridal & Glam Makeup",
    slug: "makeup",
    tags: ["Bridal Makeup", "Party Glam", "Photoshoot Ready"],
    priceFrom: "From AED 250",
    image: "/media/luxury_bridal_makeup_application_hero.webp",
    desc: "Long-lasting makeup for weddings, photoshoots, and special events. Free trial session for brides.",
  },
  {
    id: "s2",
    num: "02",
    name: "Hairstyling & Updos",
    slug: "hair",
    tags: ["Hollywood Waves", "Bridal Updos", "Veil & Crown Setting"],
    priceFrom: "From AED 200",
    image: "/media/bridal_hair_styling_updo.webp",
    desc: "Bespoke curls, sleek waves, and detailed bridal hairstyles that stay perfect throughout your event.",
  },
  {
    id: "s3",
    num: "03",
    name: "Organic Henna Art",
    slug: "henna",
    tags: ["Bridal Henna", "Arabic Floral Patterns", "Dark Red Stain"],
    priceFrom: "From AED 200",
    image: "/media/arabic_bridal_henna_design.webp",
    desc: "Traditional and modern henna designs created with pure, chemical-free henna paste.",
  },
  {
    id: "s4",
    num: "04",
    name: "Manicure & Pedicure",
    slug: "manicure-pedicure",
    tags: ["Gel Polish", "Russian Manicure", "Spa Foot Care"],
    priceFrom: "From AED 120",
    image: "/media/nails_manicure_pedicure_hero.webp",
    desc: "Clean cuticle care, long-lasting gel polish, and relaxing foot treatments in your comfort.",
  },
  {
    id: "s5",
    num: "05",
    name: "Facial Care & Skin Glow",
    slug: "facial",
    tags: ["Hydra Cleanse", "Deep Hydration", "Glowing Skin"],
    priceFrom: "From AED 180",
    image: "/media/facial_treatment_home_spa_hero.webp",
    desc: "Deep pore cleansing and moisturizing facial for fresh, radiant skin before any event.",
  },
  {
    id: "s6",
    num: "06",
    name: "Waxing & Threading",
    slug: "waxing-threading",
    tags: ["Gentle Fruit Wax", "Eyebrow Threading", "Clean & Smooth"],
    priceFrom: "From AED 150",
    image: "/media/waxing_home_service_hero.webp",
    desc: "Gentle waxing for sensitive skin and precise eyebrow threading by experienced beauticians.",
  },
];

export default function HomeServicesList() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeService = services[activeIdx];

  return (
    <section className="relative py-14 sm:py-18 px-6 sm:px-10 bg-[#FFF9F6]">
      <div className="relative z-10 max-w-[var(--max-w)] mx-auto">
        {/* Section Header */}
        <MotionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C8A49F] font-sans font-semibold block mb-1.5">
              WHAT WE OFFER
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium sm:font-semibold text-[#942548] tracking-tight">
              Our Salon <span className="italic font-normal">Services</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-sans text-[#942548] font-semibold hover:translate-x-1 transition-transform"
          >
            <span>View All Services</span>
            <IconArrowRight size={14} className="text-[#C8A49F]" />
          </Link>
        </MotionReveal>

        {/* ─── Main Content Grid: Sticky Preview on Right while Left Scrolls ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left: Interactive Service Rows (7 cols) - Scrolls normally */}
          <StaggerContainer staggerChildren={0.06} className="lg:col-span-7 space-y-3">
            {services.map((svc, idx) => {
              const isActive = idx === activeIdx;

              return (
                <StaggerItem key={svc.id}>
                  <div
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className={`group p-5 sm:p-6 rounded-[4px] border-0 transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#942548] text-white shadow-xl shadow-[#942548]/20 scale-[1.01]"
                        : "bg-white text-[#2A0A0D] hover:bg-[#942548] hover:text-white shadow-sm"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span className={`font-serif text-sm font-light transition-colors ${
                          isActive ? "text-[#E8A9BA]" : "text-[#C8A49F] group-hover:text-[#E8A9BA]"
                        }`}>
                          {svc.num}
                        </span>
                        <h3 className={`font-serif text-xl sm:text-2xl font-semibold transition-colors ${
                          isActive ? "text-white" : "text-[#942548] group-hover:text-white"
                        }`}>
                          {svc.name}
                        </h3>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className={`text-xs font-sans font-medium transition-colors ${
                          isActive ? "text-white/80" : "text-black font-medium group-hover:text-white/80"
                        }`}>
                          {svc.priceFrom}
                        </span>
                        <Link
                          href={`/services/${svc.slug}`}
                          aria-label={`Explore ${svc.name}`}
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                            isActive
                              ? "bg-white text-[#942548]"
                              : "bg-[#FBF1EE] text-[#942548] group-hover:bg-white group-hover:text-[#942548]"
                          }`}
                        >
                          <IconArrowRight size={13} />
                        </Link>
                      </div>
                    </div>

                    {/* Tags & Description */}
                    <div className="pt-2.5 pl-8 sm:pl-10">
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {svc.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-sans font-medium transition-colors ${
                              isActive
                                ? "bg-white/15 text-white/90"
                                : "bg-[#FBF1EE] text-[#942548]/70 group-hover:bg-white/15 group-hover:text-white/90"
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className={`text-xs font-sans line-clamp-2 max-w-lg transition-colors ${
                        isActive ? "text-white/85" : "text-black font-medium group-hover:text-white/85"
                      }`}>
                        {svc.desc}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          {/* Right: Sticky Photo Preview (5 cols) - Instant Preloaded Crossfade */}
          <div className="lg:col-span-5 sticky top-28 self-start hidden lg:block pt-1">
            <div className="relative aspect-[4/3] rounded-[4px] border-0 overflow-hidden shadow-2xl bg-[#FDE2E8]">
              {services.map((svc, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div
                    key={svc.slug}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-200 ease-out will-change-opacity ${
                      isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                    }`}
                  >
                    <Image
                      src={svc.image}
                      alt={svc.name}
                      fill
                      priority
                      loading="eager"
                      sizes="600px"
                      className="object-cover"
                    />
                    {/* Subtle soft rim sheen */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#942548]/15 via-transparent to-transparent pointer-events-none" />
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
