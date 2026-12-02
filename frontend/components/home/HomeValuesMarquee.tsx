"use client";

import { BeautyTickerIcon } from "@/components/icons/SalonIcons";

export default function HomeValuesMarquee() {
  const values = [
    "CRUELTY FREE",
    "PREMIUM PRODUCTS",
    "MASTER ARTISTS",
    "HYGIENIC & SANITIZED",
    "HOME & HOTEL SERVICE",
    "FREE BRIDAL TRIALS",
    "DUBAI LICENSED",
    "100% SATISFACTION",
  ];

  return (
    <section className="py-7 bg-[var(--bg-soft)] text-[var(--primary)] text-xs font-sans uppercase tracking-[0.3em] font-semibold overflow-hidden border-0">
      <div className="marquee">
        <div className="marquee__track">
          {Array.from({ length: 4 }).map((_, repeatIdx) => (
            <div key={repeatIdx} className="inline-flex items-center gap-12">
              {values.map((val, idx) => (
                <span key={idx} className="inline-flex items-center gap-12">
                  <span>{val}</span>
                  <BeautyTickerIcon
                    index={idx}
                    size={16}
                    className="text-[var(--accent)] shrink-0"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

