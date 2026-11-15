"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PreloaderV2() {
  const [percent, setPercent] = useState(0);
  const [complete, setComplete] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Only run on first visit per session
    const hasSeen = sessionStorage.getItem("tf_preloader_seen");
    if (hasSeen) {
      setComplete(true);
      return;
    }

    // Smooth counter from 0 to 100
    const duration = 1800; // ms
    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.round(eased * 100);
      setPercent(currentVal);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setTimeout(() => {
          setComplete(true);
          sessionStorage.setItem("tf_preloader_seen", "true");
        }, 300);
      }
    };

    requestAnimationFrame(updateCounter);
  }, []);

  if (!mounted || complete) return null;

  return (
    <AnimatePresence>
      {!complete && (
        <div className="fixed inset-0 z-[99999] pointer-events-none flex flex-col justify-between">
          {/* Top Half Curtain (Deep Wine Split) */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            className="w-full h-1/2 bg-[#2B0709] origin-top"
          />

          {/* Bottom Half Curtain (Deep Wine Split) */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            className="w-full h-1/2 bg-[#2B0709] origin-bottom"
          />

          {/* Center Stage: TF Monogram & Serifs Counter */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center p-6"
          >
            {/* 3D Lipstick & TF Stroke Emblem */}
            <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
              {/* Rotating Rose Gold Glow Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-[#C8A49F]/30"
              />

              {/* Monogram drawing SVG */}
              <svg
                viewBox="0 0 100 100"
                className="w-16 h-16 text-[#C8A49F]"
                fill="none"
              >
                <path
                  d="M30 25 H70 M50 25 V75 M50 48 H66"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="200"
                  strokeDashoffset={200 - percent * 2}
                  className="transition-[stroke-dashoffset] duration-75"
                />
              </svg>
            </div>

            {/* Atelier Brand Name */}
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#C8A49F] font-sans font-semibold mb-2">
              Two Fold Beauty Salon
            </span>

            {/* Large High-Contrast Serif Percentage Counter */}
            <div className="font-serif text-5xl sm:text-7xl font-light text-[#FFF9F6] tracking-tight">
              {percent < 10 ? `0${percent}` : percent}
              <span className="text-xl sm:text-2xl text-[#C8A49F] font-sans font-extralight ml-1">
                %
              </span>
            </div>

            <p className="text-[11px] text-[#FFF9F6]/50 font-sans mt-3 tracking-widest uppercase">
              Preparing Soft Luxe Atelier
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
