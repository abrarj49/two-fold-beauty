"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, X, Sparkles, Maximize2 } from "lucide-react";
import { Reel } from "@/lib/api";
import SectionLabel from "@/components/ui/SectionLabel";

interface Props {
  initialReels: Reel[];
}

export default function ReelsClient({ initialReels }: Props) {
  const [lightboxReel, setLightboxReel] = useState<Reel | null>(null);

  return (
    <div className="pt-32 pb-24 bg-[#2A0A0D] text-[#FFF9F6]">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-16 text-center">
        <SectionLabel text="Motion & Artistry" alignment="center" light />
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-[#FFF9F6] tracking-tight mt-4">
          Reels & <span className="italic text-[#C8A49F]">Stories</span>
        </h1>
        <p className="max-w-xl mx-auto text-xs sm:text-sm text-[#FBF1EE]/70 font-sans mt-4 leading-relaxed">
          Witness transformations in live motion. Real brides, gala preparations, and salon artistry across Dubai.
        </p>
      </section>

      {/* 9:16 Video Grid */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
          {initialReels.map((reel) => {
            const posterSrc = reel.posterUrl.startsWith("/")
              ? reel.posterUrl
              : `/${reel.posterUrl}`;
            return (
              <div
                key={reel.id}
                onClick={() => setLightboxReel(reel)}
                className="relative aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group cursor-pointer bg-black/40"
              >
                <Image
                  src={posterSrc}
                  alt={reel.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30" />

                {/* Top View Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10 text-[10px] uppercase font-sans tracking-widest text-white/80">
                  <span className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                    <Sparkles className="w-3 h-3 text-[#C8A49F]" />
                    {reel.views}
                  </span>

                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                    <Play className="w-3.5 h-3.5 ml-0.5" />
                  </div>
                </div>

                {/* Bottom Caption */}
                <div className="absolute bottom-5 left-5 right-5 z-10">
                  {reel.category && (
                    <span className="text-[10px] uppercase tracking-widest text-[#C8A49F] font-sans">
                      {reel.category}
                    </span>
                  )}
                  <h3 className="font-serif text-lg font-medium text-white leading-snug mt-0.5">
                    {reel.title}
                  </h3>
                  <p className="text-xs text-white/70 font-sans line-clamp-2 mt-1 font-light">
                    {reel.caption}
                  </p>
                  <div className="mt-3 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#C8A49F]">
                    <Maximize2 className="w-3 h-3" />
                    <span>Play Fullscreen</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxReel && (
        <div
          onClick={() => setLightboxReel(null)}
          className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm aspect-[9/16] rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-black"
          >
            <Image
              src={
                lightboxReel.posterUrl.startsWith("/")
                  ? lightboxReel.posterUrl
                  : `/${lightboxReel.posterUrl}`
              }
              alt={lightboxReel.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

            <button
              onClick={() => setLightboxReel(null)}
              aria-label="Close reel modal"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="absolute bottom-6 left-6 right-6 z-20 text-white">
              {lightboxReel.category && (
                <span className="text-[10px] uppercase tracking-widest text-[#C8A49F] font-sans">
                  {lightboxReel.category} Reel
                </span>
              )}
              <h3 className="font-serif text-2xl font-light mt-1">
                {lightboxReel.title}
              </h3>
              <p className="text-xs text-white/80 font-sans mt-2 leading-relaxed">
                {lightboxReel.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

