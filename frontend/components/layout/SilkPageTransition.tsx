"use client";

import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  children: React.ReactNode;
}

export default function SilkPageTransition({ children }: Props) {
  const pathname = usePathname();

  // Clean page label for transition overlay
  const pageLabel =
    pathname === "/"
      ? "Atelier"
      : pathname
          .replace(/^\//, "")
          .split("/")[0]
          .replace(/-/g, " ")
          .toUpperCase();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={pathname} className="w-full">
        {/* ─── Silk Ribbon & Wine Folding Curtains (Active on page navigation) ─── */}
        <motion.div
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 1 }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] pointer-events-none bg-[#2B0709] origin-top flex flex-col items-center justify-center"
        >
          {/* Flowing Silk Ribbon Curve Line SVG */}
          <motion.svg
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            exit={{ pathLength: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            viewBox="0 0 100 100"
            className="w-16 h-16 text-[#C8A49F] mb-3"
            fill="none"
          >
            <circle
              cx="50"
              cy="50"
              r="38"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path
              d="M36 32 H64 M50 32 V68 M50 50 H62"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </motion.svg>

          <span className="text-[10px] uppercase tracking-[0.35em] text-[#C8A49F] font-sans font-semibold">
            {pageLabel}
          </span>
        </motion.div>

        {/* ─── Content Fade-Up ─── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
