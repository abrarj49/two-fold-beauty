"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Clean page label for transition display
  const getPageLabel = (path: string) => {
    if (path === "/") return "Welcome";
    const segment = path.split("/").filter(Boolean)[0] || "";
    return segment.replace(/-/g, " ");
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div key={pathname} className="min-h-screen">
        {/* Transition Curtain Overlay */}
        <motion.div
          className="fixed inset-0 z-[9990] bg-[#4D0E13] pointer-events-none flex flex-col items-center justify-center text-[#FBF1EE]"
          initial={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
          animate={{
            clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)",
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] as const, delay: 0.1 },
          }}
          exit={{
            clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
            transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] as const },
          }}
        >
          {/* Centered TF Monogram & Page Name */}
          <div className="flex flex-col items-center gap-3">
            <div className="relative w-14 h-14 opacity-80">
              <Image
                src="/brand/logo-icon.svg"
                alt="Two Fold"
                fill
                className="object-contain filter invert"
              />
            </div>
            <p className="text-[11px] uppercase tracking-[0.3em] font-sans text-[#C8A49F]">
              {getPageLabel(pathname)}
            </p>
          </div>
        </motion.div>

        {/* Content Stagger Entry */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, delay: 0.25, ease: "easeOut" },
          }}
          exit={{
            opacity: 0,
            y: -10,
            transition: { duration: 0.3 },
          }}
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

