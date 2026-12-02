"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";

interface ServiceRow {
  number: string;
  name: string;
  count: string;
  priceRange: string;
  image: string;
  href: string;
}

const serviceCategories: ServiceRow[] = [
  {
    number: "01",
    name: "Makeup Artistry",
    count: "5 Services",
    priceRange: "AED 250 – 1,500",
    image: "/media/glamorous_bridal_makeup_portfolio.webp",
    href: "/services/makeup",
  },
  {
    number: "02",
    name: "Hair Styling & Updos",
    count: "4 Services",
    priceRange: "AED 200 – 800",
    image: "/media/bridal_updo_hairstyle_portfolio.webp",
    href: "/services/hair",
  },
  {
    number: "03",
    name: "Henna Artistry",
    count: "4 Services",
    priceRange: "AED 150 – 600",
    image: "/media/indian_bridal_henna_portfolio.webp",
    href: "/services/henna",
  },
  {
    number: "04",
    name: "Manicure & Pedicure",
    count: "5 Services",
    priceRange: "AED 120 – 450",
    image: "/media/nails_manicure_pedicure_hero.webp",
    href: "/services/manicure-pedicure",
  },
  {
    number: "05",
    name: "Waxing & Threading",
    count: "5 Services",
    priceRange: "AED 80 – 500",
    image: "/media/waxing_home_service_hero.webp",
    href: "/services/waxing-threading",
  },
  {
    number: "06",
    name: "Facial Glow Treatments",
    count: "5 Services",
    priceRange: "AED 180 – 650",
    image: "/media/facial_treatment_home_spa_hero.webp",
    href: "/services/facial",
  },
  {
    number: "07",
    name: "Kids Pamper & Packages",
    count: "4 Services",
    priceRange: "AED 100 – 2,500",
    image: "/media/kids_beauty_pamper_hero.webp",
    href: "/services/kids-packages",
  },
];

export default function GiantServiceList() {
  const [activeImage, setActiveImage] = useState<string>(serviceCategories[0].image);

  return (
    <section className="py-14 sm:py-36 px-6 sm:px-8 bg-[#FFF9F6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <SectionLabel text="Complete Repertoire" alignment="left" />
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#942548] tracking-tight">
              All Services, In Your Sanctuary
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-black font-medium max-w-sm font-sans leading-relaxed">
            Hover to preview our work or select a category to discover curated package options and custom appointments.
          </p>
        </div>

        {/* 2-Column Editorial Grid: Left List, Right Sticky Photo Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Large Typographic Rows (7 Cols) */}
          <div className="lg:col-span-7 divide-y divide-[#C8A49F]/20 border-y border-[#C8A49F]/20">
            {serviceCategories.map((item) => (
              <Link
                key={item.number}
                href={item.href}
                onMouseEnter={() => setActiveImage(item.image)}
                className="group flex items-center justify-between py-6 sm:py-8 transition-colors duration-300 hover:text-[#942548]"
              >
                <div className="flex items-baseline gap-4 sm:gap-8">
                  <span className="font-serif text-xs sm:text-sm text-[#C8A49F] font-light">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl sm:text-4xl lg:text-[2.6rem] font-light tracking-tight transition-transform duration-300 group-hover:translate-x-2">
                      {item.name}
                    </h3>
                    <p className="text-[11px] uppercase tracking-wider text-black font-medium font-sans mt-1">
                      {item.count} · {item.priceRange}
                    </p>
                  </div>
                </div>

                <div className="w-10 h-10 rounded-full border border-[#C8A49F]/30 flex items-center justify-center shrink-0 group-hover:border-[#942548] group-hover:bg-[#942548] group-hover:text-white transition-all">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>

          {/* Right Sticky Preview Box (5 Cols) */}
          <div className="hidden lg:block lg:col-span-5 sticky top-32">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-[#C8A49F]/30 photo-warm-grade">
              <Image
                src={activeImage}
                alt="Two Fold Beauty Salon Service Preview"
                fill
                sizes="(max-width: 1200px) 40vw, 30vw"
                className="object-cover transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#942548]/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 text-white text-xs uppercase tracking-[0.25em] font-sans flex items-center justify-between">
                <span>Signature Service</span>
                <span className="text-[#C8A49F]">Book Mobile Care</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

