"use client";

export default function HomeValuesMarquee() {
  const values = [
    "CRUELTY FREE",
    "CLEAN FORMULAS",
    "MASTER ARTISTS",
    "HOSPITAL-GRADE STERILIZATION",
    "PRIVATE MOBILE SANCTUARY",
    "COMPLIMENTARY BRIDAL TRIALS",
    "DUBAI LICENSED DED",
    "MADE WITH DEVOTION",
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
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

