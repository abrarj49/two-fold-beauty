"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { IconPlay, IconPause, IconVolume, IconVolumeMute } from "@/components/icons/SalonIcons";

export default function HomeVideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section className="py-24 sm:py-32 px-6 sm:px-10 bg-[var(--bg)] overflow-hidden">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Section Heading */}
        <div className="text-center space-y-3">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] font-sans font-semibold block">
            CINEMATIC GLAMOUR
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-[var(--primary)] tracking-tight">
            Watch The <span className="italic font-normal">Experience</span>
          </h2>
          <p className="text-xs sm:text-sm text-[var(--ink-soft)] font-sans font-light max-w-lg mx-auto">
            Step behind the scenes of our private bridal appointments and red-carpet transformations across Dubai.
          </p>
        </div>

        {/* Video Card (4px radius, NO BORDER) */}
        <div className="relative aspect-[16/9] w-full rounded-[4px] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.12)] bg-[var(--surface)] group">
          <video
            ref={videoRef}
            src="/media/salon_video_sample.mp4"
            poster="/media/close_up_editorial.webp"
            loop
            muted={isMuted}
            playsInline
            className="w-full h-full object-cover"
          />

          {/* Ambient Overlay & Controls */}
          <div className="absolute inset-0 bg-black/25 flex items-center justify-center transition-opacity group-hover:bg-black/15 pointer-events-none">
            <button
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause Video" : "Play Video"}
              className="pointer-events-auto w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-[var(--surface)]/90 backdrop-blur-md text-[var(--primary)] flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95"
            >
              {isPlaying ? (
                <IconPause size={24} className="text-[var(--primary)]" />
              ) : (
                <IconPlay size={24} className="text-[var(--primary)] ml-1" />
              )}
            </button>
          </div>

          {/* Sound Toggle Button */}
          <div className="absolute bottom-5 right-5 z-20">
            <button
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute Sound" : "Mute Sound"}
              className="w-10 h-10 rounded-full bg-[var(--surface)]/90 backdrop-blur-md text-[var(--primary)] flex items-center justify-center shadow-md hover:bg-[var(--surface)] transition-all"
            >
              {isMuted ? <IconVolumeMute size={16} /> : <IconVolume size={16} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

