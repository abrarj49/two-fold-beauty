"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isFirstLoad, setIsFirstLoad] = useState(true);
  const [progress, setProgress] = useState(0);
  const [preloaderDone, setPreloaderDone] = useState(false);

  const pageLabel =
    pathname === "/"
      ? "The Atelier"
      : pathname
          .replace(/^\//, "")
          .split("/")[0]
          .replace(/-/g, " ")
          .toUpperCase();

  useEffect(() => {
    // Check if this is the first site load in the session
    const hasVisited = sessionStorage.getItem("tf_visited_v3");
    if (!hasVisited) {
      setIsFirstLoad(true);
      sessionStorage.setItem("tf_visited_v3", "true");

      // Smooth progress counter from 0 to 100
      let currentProgress = 0;
      const interval = setInterval(() => {
        currentProgress += 4;
        if (currentProgress >= 100) {
          currentProgress = 100;
          setProgress(100);
          clearInterval(interval);
          setTimeout(() => setPreloaderDone(true), 350);
        } else {
          setProgress(currentProgress);
        }
      }, 30);

      return () => clearInterval(interval);
    } else {
      setIsFirstLoad(false);
      // Quick transition for subsequent navigations
      const timer = setTimeout(() => setPreloaderDone(true), 400);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  return (
    <>
      <AnimatePresence mode="wait">
        {!preloaderDone && (
          <motion.div
            key={`curtain-${pathname}`}
            initial={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-[99999] pointer-events-none bg-[#38080C] text-[#FFF9F6] flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Ambient luxury glow overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,164,159,0.18)_0%,transparent_70%)] pointer-events-none" />

            {/* Subtle background hairline framing */}
            <div className="absolute inset-8 sm:inset-14 border border-[#C8A49F]/15 pointer-events-none rounded-[2px]" />

            <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-md">
              {/* ─── Animated Double-Ring Haute Couture Monogram ─── */}
              <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
                {/* Outer spinning dashed ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border border-[#C8A49F]/30 border-dashed"
                />

                {/* Inner counter-rotating ring with diamond anchor */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-2 rounded-full border border-[#C8A49F]/20 flex items-start justify-center"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E8C4B8] -mt-0.5" />
                </motion.div>

                {/* Center Monogram */}
                <div className="w-14 h-14 rounded-full bg-[#4D0E13] flex items-center justify-center shadow-inner">
                  <span className="font-serif text-lg font-light tracking-widest text-[#E8C4B8]">
                    TF
                  </span>
                </div>
              </div>

              {/* ─── Brand Titles with Scale & Script Contrast ─── */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-1"
              >
                <span className="font-serif text-2xl sm:text-3xl font-light tracking-[0.28em] text-[#FFF9F6] block">
                  TWO FOLD
                </span>
                <span className="font-script text-3xl sm:text-4xl text-[#E8C4B8] block -mt-1">
                  Haute Beauté
                </span>
              </motion.div>

              {/* Micro Subtitle */}
              <div className="flex items-center gap-3 text-[9px] uppercase tracking-[0.35em] text-[#C8A49F] font-sans font-medium mt-3">
                <span>DUBAI</span>
                <span>✦</span>
                <span>{pageLabel}</span>
              </div>

              {/* ─── Progress Bar & Counter (First Load Only) ─── */}
              {isFirstLoad && (
                <div className="w-48 mt-8 space-y-2">
                  <div className="w-full h-[1.5px] bg-[#C8A49F]/20 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#C8A49F] to-[#E8C4B8]"
                      style={{ width: `${progress}%` }}
                      transition={{ ease: "linear" }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-sans text-[#C8A49F]/70 tracking-widest">
                    <span>SANCTUARY</span>
                    <span className="tabular-nums font-mono">{progress}%</span>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Accent Hairline on Curtain Exit */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#E8C4B8] to-transparent opacity-60"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Main Page Content Reveal ─── */}
      <motion.div
        key={`content-${pathname}`}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: isFirstLoad ? 0.2 : 0.1 }}
        className="flex-grow w-full"
      >
        {children}
      </motion.div>
    </>
  );
}
