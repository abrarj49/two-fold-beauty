"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Play, Pause, Maximize2, Sparkles, X } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";

interface ReelItem {
  id: string;
  title: string;
  caption: string;
  poster: string;
  videoUrl?: string;
  views: string;
}

const reelsData: ReelItem[] = [
  {
    id: "1",
    title: "Golden Hour Bridal Glam",
    caption: "Smokey eyes with champagne foil leaf finish for a Dubai desert sunset wedding.",
    poster: "/media/glamorous_bridal_makeup_portfolio.webp",
    views: "18.4K",
  },
  {
    id: "2",
    title: "Arabic Floral Henna Flow",
    caption: "Freehand floral wrist-to-fingertip intricate stain process.",
    poster: "/media/arabic_bridal_henna_design.webp",
    views: "24.2K",
  },
  {
    id: "3",
    title: "Editorial Textured Updo",
    caption: "Securing pearl pins into romantic waves for the grand reception.",
    poster: "/media/bridal_updo_hairstyle_portfolio.webp",
    views: "12.8K",
  },
  {
    id: "4",
    title: "Party Glow Transformation",
    caption: "Sculpted contours and glossy berry lip for an evening celebration at DIFC.",
    poster: "/media/dramatic_party_makeup.webp",
    views: "31.5K",
  },
  {
    id: "5",
    title: "Russian Gel Manicure Finish",
    caption: "Flawless cuticle cleanup and high-shine blush neutral polish.",
    poster: "/media/nails_manicure_pedicure_hero.webp",
    views: "9.6K",
  },
];

export default function ReelsRail() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [lightboxReel, setLightboxReel] = useState<ReelItem | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll > 0) {
      setScrollProgress((scrollLeft / maxScroll) * 100);
    }
  };

  const togglePlay = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPlayingId(playingId === id ? null : id);
  };

  return (
    <section className="py-14 sm:py-36 bg-[#2A0A0D] text-[#FFF9F6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <SectionLabel text="Reels & Motion" alignment="left" light />
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#FFF9F6] tracking-tight">
            Artistry in Motion
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#FBF1EE]/70 max-w-sm font-sans leading-relaxed">
          Behind-the-scenes transformations, henna time-lapses, and bridal suite preparations captured live across Dubai.
        </p>
      </div>

      {/* Horizontal Draggable / Scrollable Rail */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-none cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: "none" }}
        >
          {reelsData.map((reel) => {
            const isPlaying = playingId === reel.id;
            return (
              <div
                key={reel.id}
                onClick={() => setLightboxReel(reel)}
                className="relative shrink-0 w-[240px] sm:w-[280px] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group cursor-pointer snap-start bg-black/40"
              >
                {/* Reel Poster Image */}
                <Image
                  src={reel.poster}
                  alt={reel.title}
                  fill
                  sizes="280px"
                  className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                    isPlaying ? "scale-105 brightness-110" : ""
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30" />

                {/* Top Badge: Views & Sparkle */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10 text-[10px] uppercase font-sans tracking-widest text-white/80">
                  <span className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                    <Sparkles className="w-3 h-3 text-[#C8A49F]" />
                    {reel.views}
                  </span>

                  <button
                    onClick={(e) => togglePlay(reel.id, e)}
                    aria-label={isPlaying ? "Pause reel" : "Play reel"}
                    className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white hover:text-black transition-all"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                  </button>
                </div>

                {/* Bottom Caption & Expand Pill */}
                <div className="absolute bottom-5 left-5 right-5 z-10">
                  <h3 className="font-serif text-lg font-medium text-white leading-snug">
                    {reel.title}
                  </h3>
                  <p className="text-xs text-white/70 font-sans line-clamp-2 mt-1 font-light">
                    {reel.caption}
                  </p>
                  <div className="mt-3 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#C8A49F]">
                    <Maximize2 className="w-3 h-3" />
                    <span>Watch Fullscreen</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Horizontal Progress Bar Line (Wonder Theme Pattern) */}
        <div className="mt-4 w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#C8A49F] to-[#B88A6A] transition-all duration-150"
            style={{ width: `${Math.max(15, scrollProgress)}%` }}
          />
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxReel && (
        <div
          onClick={() => setLightboxReel(null)}
          className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm aspect-[9/16] rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-black"
          >
            <Image
              src={lightboxReel.poster}
              alt={lightboxReel.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

            <button
              onClick={() => setLightboxReel(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="absolute bottom-6 left-6 right-6 z-20 text-white">
              <span className="text-[10px] uppercase tracking-widest text-[#C8A49F] font-sans">
                Two Fold Reel
              </span>
              <h3 className="font-serif text-2xl font-light mt-1">{lightboxReel.title}</h3>
              <p className="text-xs text-white/80 font-sans mt-2 leading-relaxed">
                {lightboxReel.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

