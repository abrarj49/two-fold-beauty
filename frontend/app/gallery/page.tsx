"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Sparkles, Maximize2 } from "lucide-react";
import { getPortfolio, PortfolioItem } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";

export default function GalleryPage() {
  const items = getPortfolio();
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

  const filteredItems =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div className="pt-32 pb-24 bg-[#FBF1EE]">
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-16 text-center">
        <SectionLabel text="Visual Anthology" alignment="center" />
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-[#4D0E13] tracking-tight mt-4">
          The Two Fold <span className="italic">Portfolio</span>
        </h1>
        <p className="max-w-xl mx-auto text-xs sm:text-sm text-[#2A0A0D]/75 font-sans mt-4 leading-relaxed">
          An intimate look at our bridal transformations, couture hairstyling, and traditional henna artistry across Dubai.
        </p>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-sans tracking-wider uppercase transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-[#4D0E13] text-[#FFF9F6] shadow-sm font-semibold"
                  : "bg-[#FFF9F6] text-[#2A0A0D]/80 border border-[#C8A49F]/30 hover:border-[#4D0E13]/50"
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
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-[#C8A49F]/30 cursor-pointer photo-warm-grade bg-black/5"
            >
              <Image
                src={`/${item.image}`}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Gradient Overlay & Details on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase tracking-widest text-[#C8A49F] font-sans">
                  {item.category}
                </span>
                <h3 className="font-serif text-xl font-normal leading-snug mt-1">
                  {item.title}
                </h3>
                <p className="text-xs text-white/80 font-sans line-clamp-2 mt-1.5 font-light">
                  {item.caption}
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#C8A49F]">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Enlarge Preview</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#FFF9F6] rounded-3xl overflow-hidden shadow-2xl border border-white/20 flex flex-col"
          >
            {/* Image Container */}
            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full bg-black">
              <Image
                src={`/${activeItem.image}`}
                alt={activeItem.title}
                fill
                className="object-contain"
              />
              <button
                onClick={() => setActiveItem(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Details Bar */}
            <div className="p-6 sm:p-8 space-y-2 bg-[#FFF9F6] text-[#2A0A0D]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-[#C8A49F] font-sans font-semibold">
                  {activeItem.category}
                </span>
              </div>
              <h3 className="font-serif text-2xl font-light text-[#4D0E13]">
                {activeItem.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#2A0A0D]/75 font-sans leading-relaxed font-light">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

