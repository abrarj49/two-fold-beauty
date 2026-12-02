"use client";

import { useState, useEffect, useRef } from "react";
import { IconPlay } from "@/components/icons/SalonIcons";
import { MotionReveal, StaggerContainer, StaggerItem } from "@/components/motion/MotionReveal";
import { getApiReels, Reel } from "@/lib/api";
import { toMediaUrl } from "@/lib/media";

const fallbackReels: Reel[] = [
  {
    id: 1,
    title: "Vanity Bridal Glam",
    caption: "",
    posterUrl: "",
    videoUrl: "/media/reels/reel-1.mp4",
    views: "",
    category: "Bridal",
  },
  {
    id: 2,
    title: "Penthouse Bridal Reveal",
    caption: "",
    posterUrl: "",
    videoUrl: "/media/reels/reel-2.mp4",
    views: "",
    category: "Bridal",
  },
  {
    id: 3,
    title: "Signature Glam Artistry",
    caption: "",
    posterUrl: "",
    videoUrl: "/media/reels/reel-3.mp4",
    views: "",
    category: "Makeup",
  },
  {
    id: 4,
    title: "Evening Gown Radiance",
    caption: "",
    posterUrl: "",
    videoUrl: "/media/reels/reel-4.mp4",
    views: "",
    category: "Glam",
  },
];

export default function HomeVideoSection() {
  const [reels, setReels] = useState<Reel[]>(fallbackReels);
  const [pausedMap, setPausedMap] = useState<Record<number, boolean>>({});
  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});

  useEffect(() => {
    getApiReels()
      .then((data) => {
        if (data && data.length > 0) {
          const activeReels = data.filter(
            (r: any) =>
              r.isActive !== 0 &&
              r.isActive !== false &&
              r.videoUrl &&
              r.videoUrl !== "/media/salon_video_sample.mp4"
          );
          if (activeReels.length > 0) {
            setReels(activeReels.slice(0, 4));
          }
        }
      })
      .catch(() => {});
  }, []);

  const togglePlay = (id: number) => {
    const video = videoRefs.current[id];
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
      setPausedMap((prev) => ({ ...prev, [id]: false }));
    } else {
      video.pause();
      setPausedMap((prev) => ({ ...prev, [id]: true }));
    }
  };

  return (
    <section className="relative py-12 sm:py-14 px-4 sm:px-8 bg-[#521026] text-white overflow-hidden">
      {/* ─── Couture Studio Radial Lighting & Architectural Hairlines ─── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 42%, rgba(148,37,72,0.72) 0%, rgba(74,13,34,0.92) 60%, rgba(36,6,16,1) 100%)",
        }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F4B6CD]/30 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#F4B6CD]/30 to-transparent pointer-events-none" />

      {/* Ghost Script Watermark Behind Phones */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-script text-[clamp(6rem,18vw,14rem)] text-[#FDE2E8]/[0.06] whitespace-nowrap leading-none">
          Atelier Motion
        </span>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto space-y-7 sm:space-y-8">
        {/* Compact Luxury Header */}
        <MotionReveal className="text-center max-w-2xl mx-auto space-y-2">
          <div className="flex items-center justify-center gap-3">
            <span className="w-7 h-px bg-[#F4B6CD]/50" />
            <span className="text-[10px] uppercase tracking-[0.32em] text-[#F4B6CD] font-sans font-bold">
              MOBILE ATELIER REELS
            </span>
            <span className="w-7 h-px bg-[#F4B6CD]/50" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium sm:font-semibold text-white tracking-tight leading-tight">
            See Our Artists <span className="italic font-normal text-[#F4B6CD]">in Motion</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed max-w-lg mx-auto">
            Real transformations captured during our private mobile appointments across Dubai.
          </p>
        </MotionReveal>

        {/* ─── 4 Luxury Dark-Pink Rose-Titanium iPhones in a Single Screen Row ─── */}
        <StaggerContainer
          staggerChildren={0.1}
          className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7 items-center justify-items-center pt-1 pb-2"
        >
          {reels.slice(0, 4).map((reel, idx) => {
            const reelId: number = Number(reel.id) || idx + 1;
            const isPaused = pausedMap[reelId] === true;
            const isCenterPair = idx === 1 || idx === 2;

            return (
              <StaggerItem
                key={reelId}
                className={`w-full flex justify-center transition-transform duration-500 ${
                  isCenterPair ? "lg:-translate-y-2.5" : "lg:translate-y-1.5"
                }`}
              >
                {/* ─── Brushed Dark-Pink / Rose-Titanium iPhone Frame ─── */}
                <div className="group relative w-full max-w-[205px] sm:max-w-[218px] aspect-[9/17.8] rounded-[38px] p-[9px] bg-gradient-to-b from-[#B83B64] via-[#7A1B39] to-[#3A0918] shadow-[0_24px_60px_rgba(0,0,0,0.55),0_0_28px_rgba(244,182,205,0.12)] hover:shadow-[0_30px_75px_rgba(0,0,0,0.7),0_0_38px_rgba(244,182,205,0.24)] hover:-translate-y-2 transition-all duration-300 ring-1 ring-[#F4B6CD]/45 select-none">
                  {/* Specular Metallic Rim Sheen */}
                  <div className="absolute inset-[1px] rounded-[37px] ring-1 ring-inset ring-white/20 pointer-events-none" />

                  {/* Brushed Rose-Gold Side Buttons */}
                  <div className="absolute -left-[3px] top-16 w-[3px] h-5 bg-gradient-to-b from-[#F4B6CD] to-[#942548] rounded-l-md" />
                  <div className="absolute -left-[3px] top-24 w-[3px] h-8 bg-gradient-to-b from-[#F4B6CD] to-[#942548] rounded-l-md" />
                  <div className="absolute -left-[3px] top-34 w-[3px] h-8 bg-gradient-to-b from-[#F4B6CD] to-[#942548] rounded-l-md" />
                  <div className="absolute -right-[3px] top-22 w-[3px] h-10 bg-gradient-to-b from-[#F4B6CD] to-[#942548] rounded-r-md" />

                  {/* Inner Obsidian Glass Screen: Pure Clean Video Only */}
                  <div className="relative w-full h-full rounded-[30px] overflow-hidden bg-[#120308] ring-1 ring-black/80">
                    {/* Dynamic Island with Camera Lens Glint */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-3.5 rounded-full bg-black z-30 flex items-center justify-end pr-1.5 shadow-md pointer-events-none">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#24121B] ring-1 ring-[#F4B6CD]/25" />
                    </div>

                    {/* Full-Bleed Pure Video (No Text, No Cover Image, No Icons) */}
                    <video
                      key={reel.videoUrl || reelId}
                      ref={(el) => {
                        videoRefs.current[reelId] = el;
                      }}
                      src={toMediaUrl(reel.videoUrl, `/media/reels/reel-${idx + 1}.mp4`)}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="auto"
                      onClick={() => togglePlay(reelId)}
                      className="absolute inset-0 w-full h-full object-cover cursor-pointer"
                    />

                    {/* Minimal Play Indicator ONLY if user manually paused */}
                    {isPaused && (
                      <div
                        onClick={() => togglePlay(reelId)}
                        className="absolute inset-0 z-20 flex items-center justify-center bg-black/30 cursor-pointer"
                      >
                        <div className="w-11 h-11 rounded-full bg-white/95 text-[#942548] flex items-center justify-center shadow-xl">
                          <IconPlay size={16} className="ml-0.5" />
                        </div>
                      </div>
                    )}

                    {/* iPhone Home Bottom Indicator */}
                    <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-16 h-1 bg-white/55 rounded-full z-30 pointer-events-none" />
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
