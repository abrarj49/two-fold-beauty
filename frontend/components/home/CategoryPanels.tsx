"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";

interface CategoryPanel {
  id: string;
  name: string;
  tagline: string;
  priceFrom: string;
  image: string;
  href: string;
  bgTone: string;
  textTone: string;
}

const panels: CategoryPanel[] = [
  {
    id: "makeup",
    name: "Makeup Artistry",
    tagline: "Bridal, photoshoot & party couture with luxury international cosmetics.",
    priceFrom: "From AED 250",
    image: "/media/makeup_service_close_up_shot.webp",
    href: "/services/makeup",
    bgTone: "bg-[#942548]",
    textTone: "text-[#FFF9F6]",
  },
  {
    id: "hair",
    name: "Hair Styling",
    tagline: "Intricate wedding updos, romantic Hollywood waves, and sleek finishes.",
    priceFrom: "From AED 200",
    image: "/media/bridal_hair_styling_updo.webp",
    href: "/services/hair",
    bgTone: "bg-[#C8A49F]",
    textTone: "text-[#942548]",
  },
  {
    id: "henna",
    name: "Henna Artistry",
    tagline: "Intricate Arabic floral motifs and traditional Indian bridal patterns.",
    priceFrom: "From AED 150",
    image: "/media/arabic_bridal_henna_design.webp",
    href: "/services/henna",
    bgTone: "bg-[#F5E3DE]",
    textTone: "text-[#942548]",
  },
  {
    id: "nails",
    name: "Nails & Care",
    tagline: "Classic, Russian and gel manicures, foot spa pedicures and nail art.",
    priceFrom: "From AED 120",
    image: "/media/nails_manicure_pedicure_hero.webp",
    href: "/services/manicure-pedicure",
    bgTone: "bg-[#942548]",
    textTone: "text-[#FFF9F6]",
  },
];

export default function CategoryPanels() {
  const [activePanel, setActivePanel] = useState<string>("makeup");

  return (
    <section className="py-12 sm:py-32 px-6 sm:px-8 bg-[#FBF1EE] border-t border-[#C8A49F]/20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <SectionLabel text="Core Disciplines" alignment="left" />
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#942548] tracking-tight">
              Tailored Rituals, <span className="italic">Elevated</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-black font-medium max-w-md font-sans leading-relaxed">
            Every service is conducted with meticulous hygiene protocols and custom beauty preparations in your private setting.
          </p>
        </div>

        {/* Desktop Expandable Accordion Row / Mobile Snap Scroll */}
        <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[580px] overflow-x-auto snap-x snap-mandatory pb-4 lg:pb-0">
          {panels.map((panel) => {
            const isHovered = activePanel === panel.id;
            return (
              <div
                key={panel.id}
                onMouseEnter={() => setActivePanel(panel.id)}
                className={`relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] snap-center shrink-0 w-full lg:w-auto ${
                  panel.bgTone
                } ${panel.textTone} ${
                  isHovered ? "lg:flex-[2.8]" : "lg:flex-[1]"
                } min-h-[380px] lg:min-h-0 flex flex-col justify-between p-8`}
              >
                {/* Background Image with Reveal Fade */}
                <div
                  className={`absolute inset-0 z-0 transition-opacity duration-700 ${
                    isHovered ? "opacity-35 scale-105" : "opacity-15 scale-100"
                  }`}
                >
                  <Image
                    src={panel.image}
                    alt={panel.name}
                    fill
                    className="object-cover transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                </div>

                {/* Top Info */}
                <div className="relative z-10 flex items-start justify-between">
                  <span className="text-[10px] uppercase tracking-[0.3em] font-sans opacity-80">
                    {panel.priceFrom}
                  </span>
                  <div className="w-10 h-10 rounded-full border border-current/30 flex items-center justify-center transition-transform group-hover:scale-110">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </div>
                </div>

                {/* Bottom Details & Link */}
                <div className="relative z-10 space-y-3">
                  <h3 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight">
                    {panel.name}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm font-sans font-normal leading-relaxed max-w-sm transition-all duration-500 ${
                      isHovered ? "opacity-90 max-h-24" : "opacity-75 max-h-16 lg:line-clamp-2"
                    }`}
                  >
                    {panel.tagline}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={panel.href}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold underline underline-offset-4 hover:opacity-80 transition-opacity"
                    >
                      <span>Explore Category</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

