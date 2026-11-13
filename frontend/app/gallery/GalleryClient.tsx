"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Sparkles, Maximize2 } from "lucide-react";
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

  const filteredItems =
    selectedCategory === "All"
      ? initialItems
      : initialItems.filter((item) => item.category === selectedCategory);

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
                src={item.image.startsWith("/") ? item.image : `/${item.image}`}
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
          className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#2A0A0D] rounded-3xl overflow-hidden shadow-2xl border border-white/10"
          >
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="relative aspect-[4/5] md:aspect-auto md:col-span-8 h-80 sm:h-[500px]">
                <Image
                  src={
                    activeItem.image.startsWith("/")
                      ? activeItem.image
                      : `/${activeItem.image}`
                  }
                  alt={activeItem.title}
                  fill
                  className="object-contain bg-black/40"
                />
              </div>

              <div className="p-8 md:col-span-4 flex flex-col justify-between bg-[#1f0709] text-[#FFF9F6]">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#C8A49F] font-sans block mb-2">
                    {activeItem.category}
                  </span>
                  <h3 className="font-serif text-2xl font-light leading-snug">
                    {activeItem.title}
                  </h3>
                  <div className="w-8 h-[1px] bg-[#C8A49F]/40 my-4" />
                  <p className="text-xs text-[#FFF9F6]/80 font-sans leading-relaxed">
                    {activeItem.caption}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/10 flex items-center justify-between text-[11px] font-sans text-[#C8A49F]">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Two Fold Signature
                  </span>
                  <span className="text-white/60">Dubai, UAE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

