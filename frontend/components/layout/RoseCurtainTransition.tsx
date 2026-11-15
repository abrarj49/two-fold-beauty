"use client";

import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  children: React.ReactNode;
}

export default function RoseCurtainTransition({ children }: Props) {
  const pathname = usePathname();

  // Clean page label for transition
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
        {/* ─── Rose Curtain Overlay (Section 5.1) ─── */}
        <motion.div
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          animate={{ clipPath: "inset(0 0 100% 0)" }}
          exit={{ clipPath: "inset(100% 0 0% 0)" }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] pointer-events-none bg-[var(--primary)] flex flex-col items-center justify-center text-[var(--primary-ink)]"
        >
          {/* TF Monogram Drawing Stroke */}
          <div className="relative w-20 h-20 mb-3 flex items-center justify-center">
            <svg
              viewBox="0 0 100 100"
              className="w-16 h-16 text-[var(--accent)]"
              fill="none"
            >
              <circle
                cx="50"
                cy="50"
                r="38"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="opacity-40"
              />
              <motion.path
                d="M32 30 H68 M50 30 V70 M50 48 H64"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
              />
            </svg>
          </div>

          <span className="text-[11px] uppercase tracking-[0.35em] text-[var(--accent-2)] font-sans font-semibold">
            {pageLabel}
          </span>
        </motion.div>

        {/* ─── Main Content Fade & Rise ─── */}
        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="flex-grow w-full"
        >
          {children}
        </motion.main>
      </motion.div>
    </AnimatePresence>
  );
}

