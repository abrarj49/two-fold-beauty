"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [preloaderDone, setPreloaderDone] = useState(false);

  // Bypass preloader completely on admin routes
  if (pathname?.startsWith("/admin")) {
    return <>{children}</>;
  }

  useEffect(() => {
    // Reset state on load
    setProgress(0);
    setPreloaderDone(false);

    let current = 0;
    const interval = setInterval(() => {
      // Fast, snappy counting up to 100% (~200ms total)
      current += 5;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setPreloaderDone(true);
        }, 70);
      } else {
        setProgress(current);
      }
    }, 10);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {!preloaderDone && (
          <motion.div
            key="luxury-preloader"
            initial={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.32, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-[99999] pointer-events-none bg-[var(--bg)] text-[var(--ink)] flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Subtle luxury ambient radial glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,152,172,0.22)_0%,transparent_70%)] pointer-events-none" />

            {/* Inner architectural hairline frame */}
            <div className="absolute inset-6 sm:inset-12 border border-[var(--primary)]/15 pointer-events-none rounded-[2px]" />

            <div className="relative z-10 flex flex-col items-center text-center px-6">
              {/* Brand Header */}
              <div className="flex flex-col items-center space-y-2.5 mb-6 sm:mb-8">
                <Image
                  src="/brand/svg/wine/logo-icon_wine.svg"
                  alt="Two Fold Monogram"
                  width={44}
                  height={38}
                  unoptimized
                  priority
                  className="h-10 sm:h-12 w-auto object-contain"
                />
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.35em] text-[var(--primary)] font-sans font-semibold block">
                  TWO FOLD BEAUTY SALON
                </span>
                <span className="font-script text-xl sm:text-2xl text-[var(--accent)] block">
                  Dubai
                </span>
              </div>

              {/* ─── Prominent 100% Numerical Counter (Light Theme with Ink Color) ─── */}
              <div className="flex items-baseline justify-center font-serif text-7xl sm:text-8xl lg:text-9xl font-light tracking-tight text-[var(--ink)] select-none my-2">
                <span className="tabular-nums drop-shadow-sm">{progress}</span>
                <span className="text-3xl sm:text-4xl lg:text-5xl font-light text-[var(--primary)] ml-1">
                  %
                </span>
              </div>

              {/* ─── Minimal Progress Bar ─── */}
              <div className="w-56 sm:w-72 mt-6 sm:mt-8 space-y-2">
                <div className="w-full h-[2px] bg-[var(--primary)]/15 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] transition-all duration-75 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] uppercase font-sans text-black font-medium tracking-[0.25em] font-medium">
                  <span>Loading</span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            {/* Trailing accent line on exit */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent opacity-40"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Page Content (No transform so position: sticky works cleanly on all pages) */}
      <motion.div
        key={`content-${pathname}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="flex-grow w-full"
      >
        {children}
      </motion.div>
    </>
  );
}
