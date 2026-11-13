"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if previously visited in this session
    const hasVisited = sessionStorage.getItem("tf_visited");
    if (hasVisited) {
      setLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(false);
      sessionStorage.setItem("tf_visited", "true");
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const },
          }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#4D0E13] text-[#FBF1EE]"
        >
          {/* Animated TF Monogram */}
          <div className="relative w-28 h-28 mb-6">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <motion.path
                d="M 32 36 L 140 36 M 92 36 L 92 165 C 92 145 105 130 115 110 C 122 95 118 78 105 60"
                fill="none"
                stroke="#C8A49F"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
              <motion.path
                d="M 92 86 L 150 86 M 92 126 L 138 126"
                fill="none"
                stroke="#FFF9F6"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.3, ease: "easeInOut" }}
              />
              <motion.path
                d="M 140 42 C 162 55 174 80 172 108 C 170 136 152 160 126 172 C 110 180 88 180 68 174"
                fill="none"
                stroke="#B88A6A"
                strokeWidth="2"
                strokeDasharray="4 4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.8 }}
                transition={{ duration: 1.4, delay: 0.4, ease: "easeInOut" }}
              />
            </svg>
          </div>

          {/* Brand Name Typography */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center"
          >
            <h1 className="font-serif text-2xl tracking-[0.25em] text-[#FFF9F6] font-light">
              TWO FOLD
            </h1>
            <div className="flex items-center justify-center gap-3 mt-2">
              <span className="h-[1px] w-6 bg-[#C8A49F]/40" />
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#C8A49F] font-sans">
                Beauty Salon · Dubai
              </p>
              <span className="h-[1px] w-6 bg-[#C8A49F]/40" />
            </div>
          </motion.div>

          {/* Subtle loading line */}
          <div className="absolute bottom-12 w-32 h-[1px] bg-white/10 overflow-hidden">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
              className="w-full h-full bg-[#C8A49F]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

