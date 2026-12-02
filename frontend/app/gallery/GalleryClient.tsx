"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Sparkles, Maximize2, ArrowRight } from "lucide-react";
import { PortfolioItem } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";

interface Props {
  initialItems: PortfolioItem[];
}

export default function GalleryClient({ initialItems }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);

  const categories = [
    "All",
    "Makeup",
    "Hair",
    "Henna",
    "Pedicure & Manicure",
    "Studio",
  ];

  const safeItems = (initialItems || []).filter((item) => {
    const text = `${item.title || ""} ${item.caption || ""} ${item.image || ""}`.toLowerCase();
    return (
      !text.includes("rowda") &&
      !text.includes("sultan") &&
      !text.includes("rora") &&
      !text.includes("owner_rowda")
    );
  });

  const filteredItems =
    selectedCategory === "All"
      ? safeItems
      : safeItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="pt-32 pb-24 bg-[#FFF9F6]">
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-12 text-center">
        <SectionLabel text="Visual Anthology" alignment="center" />
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-[#942548] tracking-tight mt-3">
          The Two Fold <span className="italic">Portfolio</span>
        </h1>
        <p className="max-w-xl mx-auto text-xs sm:text-sm text-black font-medium font-sans mt-3 leading-relaxed">
          An intimate look at our bridal transformations, couture hairstyling, and traditional henna artistry across Dubai.
        </p>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-sans tracking-wider uppercase transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-[#942548] text-white shadow-md font-semibold scale-105"
                  : "bg-white text-black font-medium border border-[#E598AC]/30 hover:border-[#942548]/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry / Responsive Grid */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group relative aspect-[3/4] rounded-[4px] border-0 overflow-hidden shadow-lg cursor-pointer bg-black/5"
            >
              <Image
                src={item.image.startsWith("/") ? item.image : `/${item.image}`}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Gradient Overlay & Details on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#942548]/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase tracking-widest text-[#F8CAD5] font-sans font-semibold">
                  {item.category}
                </span>
                <h3 className="font-serif text-2xl font-normal leading-snug mt-1">
                  {item.title}
                </h3>
                <p className="text-xs text-white/90 font-sans line-clamp-2 mt-1.5 font-light">
                  {item.caption}
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#F8CAD5] font-medium">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Enlarge Preview</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Redesigned Lightbox Modal (#942548 Signature Dark Pink Luxury Theme) ─── */}
      {activeItem && (
        <div
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-[99999] bg-[#2D0610]/80 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#942548] rounded-[4px] border-0 overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.5)]"
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveItem(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white text-[#942548] flex items-center justify-center hover:bg-[#FDE2E8] hover:scale-105 transition-all shadow-md"
            >
              <X className="w-5 h-5 stroke-[2.5]" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              {/* Photo Area */}
              <div className="relative aspect-[4/5] md:aspect-auto md:col-span-7 h-80 sm:h-[500px] bg-black/40">
                <Image
                  src={
                    activeItem.image.startsWith("/")
                      ? activeItem.image
                      : `/${activeItem.image}`
                  }
                  alt={activeItem.title}
                  fill
                  className="object-contain p-2 sm:p-4"
                />
              </div>

              {/* Details Panel in Signature Couture Dark Pink */}
              <div className="p-8 sm:p-10 md:col-span-5 flex flex-col justify-between bg-gradient-to-b from-[#942548] to-[#7A1A39] text-white">
                <div>
                  <div className="inline-block px-3 py-1 rounded-full bg-white/15 text-[#F8CAD5] text-[10px] uppercase tracking-widest font-sans font-semibold mb-3">
                    {activeItem.category}
                  </div>
                  
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal leading-tight text-white">
                    {activeItem.title}
                  </h3>
                  
                  <div className="w-10 h-[2px] bg-[#F8CAD5]/40 my-4" />
                  
                  <p className="text-xs sm:text-sm text-white/90 font-sans font-normal leading-relaxed">
                    {activeItem.caption}
                  </p>
                </div>

                <div className="pt-6 space-y-4">
                  {/* Direct Action Button */}
                  <Link
                    href={`/book?service=${encodeURIComponent(activeItem.title)}`}
                    onClick={() => setActiveItem(null)}
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-full bg-white text-[#942548] text-xs font-sans uppercase tracking-widest font-semibold hover:bg-[#FDE2E8] hover:scale-[1.02] transition-all shadow-md"
                  >
                    <span>Reserve This Look</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <div className="pt-3 border-t border-white/15 flex items-center justify-between text-[11px] font-sans text-[#F8CAD5]">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Two Fold Signature
                    </span>
                    <span className="text-white/70">Dubai Atelier</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
