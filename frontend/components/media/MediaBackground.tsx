"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export interface MediaItem {
  type: "video" | "image" | "youtube";
  src: string;
  poster?: string;
  overlay?: number; // 0 to 1
  fadeTo?: string;  // CSS color/variable e.g. "var(--bg)"
  focal?: [number, number]; // [x%, y%] e.g. [50, 40]
  grayscale?: boolean;
  blur?: number;
  loop?: boolean;
  muted?: boolean;
  speed?: number;
}

interface Props {
  media?: MediaItem;
  priority?: boolean;
  className?: string;
  alt?: string;
  children?: React.ReactNode;
}

export default function MediaBackground({
  media,
  priority = false,
  className = "",
  alt = "Two Fold Beauty Salon",
  children,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check reduced motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setInView(entry.isIntersecting);
          if (videoRef.current) {
            if (entry.isIntersecting) {
              videoRef.current.play().catch(() => {});
            } else {
              videoRef.current.pause();
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  if (!media) {
    return (
      <div
        ref={containerRef}
        className={`relative overflow-hidden bg-[var(--bg-soft)] ${className}`}
      >
        {children}
      </div>
    );
  }

  const focalStyle = media.focal
    ? { objectPosition: `${media.focal[0]}% ${media.focal[1]}%` }
    : undefined;

  const filterStyle =
    media.grayscale || media.blur
      ? {
          filter: `${media.grayscale ? "grayscale(100%) " : ""}${
            media.blur ? `blur(${media.blur}px)` : ""
          }`,
        }
      : undefined;

  const overlayOpacity = media.overlay ?? 0.25;
  const fadeColor = media.fadeTo || "var(--bg)";

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[var(--bg-soft)] ${className}`}
    >
      {/* ─── Media Layer: Video or Image ─── */}
      {media.type === "video" && !prefersReducedMotion ? (
        <video
          ref={videoRef}
          src={media.src}
          poster={media.poster || media.src}
          autoPlay
          muted={media.muted !== false}
          loop={media.loop !== false}
          playsInline
          style={{ ...focalStyle, ...filterStyle }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      ) : (
        <Image
          src={media.src || media.poster || "/media/close_up_editorial.webp"}
          alt={alt}
          fill
          priority={priority}
          sizes="100vw"
          style={{ ...focalStyle, ...filterStyle }}
          className="object-cover pointer-events-none"
        />
      )}

      {/* ─── Tonal Tint Overlay ─── */}
      <div
        className="absolute inset-0 pointer-events-none bg-[var(--primary)]"
        style={{ opacity: overlayOpacity }}
      />

      {/* ─── Siella FadeTo Gradient: Dissolves into the page color at the bottom ─── */}
      {media.fadeTo && (
        <div
          className="absolute inset-x-0 bottom-0 h-64 sm:h-80 pointer-events-none"
          style={{
            background: `linear-gradient(to top, ${fadeColor} 0%, ${fadeColor} 30%, transparent 100%)`,
          }}
        />
      )}

      {/* Optional Inner Child Content */}
      {children}
    </div>
  );
}
