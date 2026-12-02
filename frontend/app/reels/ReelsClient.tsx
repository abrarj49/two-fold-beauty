"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Reel } from "@/lib/api";
import { toMediaUrl } from "@/lib/media";
import SectionLabel from "@/components/ui/SectionLabel";

interface Props {
  initialReels: Reel[];
}

export default function ReelsClient({ initialReels }: Props) {
  const [lightboxReel, setLightboxReel] = useState<Reel | null>(null);

  return (
    <div className="pt-32 pb-24 bg-[#2A0A0D] text-[#FFF9F6]">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-12 text-center">
        <SectionLabel text="Motion & Artistry" alignment="center" light />
        <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#FFF9F6] tracking-tight mt-4">
          Reels & <span className="italic text-[#C8A49F]">Motion</span>
        </h1>
        <p className="max-w-xl mx-auto text-xs sm:text-sm text-[#FBF1EE]/75 font-sans mt-4 leading-relaxed">
          Witness real bridal transformations, hair architecture, and at-home luxury care across Dubai.
        </p>
      </section>

      {/* Pure Clean 9:16 Video Grid (No Cover Images, No Clutter) */}
      <section className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {initialReels.slice(0, 4).map((reel) => {
            const videoSrc = toMediaUrl(reel.videoUrl, "/media/salon_video_sample.mp4");
            return (
              <div
                key={reel.id}
                onClick={() => setLightboxReel(reel)}
                className="relative aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group cursor-pointer bg-black"
              >
                <video
                  src={videoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      {lightboxReel && (
        <div
          onClick={() => setLightboxReel(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm aspect-[9/16] max-h-[88vh] rounded-3xl overflow-hidden bg-black shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxReel(null)}
              aria-label="Close"
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/85 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <video
              src={toMediaUrl(lightboxReel.videoUrl, "/media/salon_video_sample.mp4")}
              autoPlay
              loop
              controls
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
}
