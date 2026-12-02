"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { IconArrowRight, IconCheckAtelier } from "@/components/icons/SalonIcons";
import { MotionReveal, StaggerContainer, StaggerItem } from "@/components/motion/MotionReveal";

export default function HomeWhyUs() {
  const points = [
    {
      title: "Premium Makeup Brands",
      desc: "We exclusively use original Dior, NARS, Charlotte Tilbury, and Chanel products for long-lasting results.",
    },
    {
      title: "Strict Cleanliness & Hygiene",
      desc: "Every tool is thoroughly cleaned and sanitized. We use fresh, single-use applicators for each client.",
    },
    {
      title: "Convenient Home & Hotel Visits",
      desc: "Our beauty artists arrive on time with vanity lights, styling chairs, and everything needed for your service.",
    },
    {
      title: "Free Bridal Trial Session",
      desc: "Included with every bridal package so you can preview and love your wedding look before the big day.",
    },
  ];

  return (
    <section className="relative py-14 sm:py-18 px-6 sm:px-10 bg-[var(--bg)] overflow-hidden">
      {/* ─── Arabic Makeup Pattern Background (Henna Paisley Beauty) ─── */}
      

      <div className="relative z-10 max-w-[var(--max-w)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* ─── Left Column: Checklist with ✦ Markers (7 cols) ─── */}
        <MotionReveal direction="left" className="lg:col-span-7 space-y-6">
          <span className="text-[10px] uppercase tracking-[0.28em] text-[var(--accent)] font-sans font-semibold block">
            WHY TWO FOLD
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#942548] tracking-tight leading-tight">
            Why Our Clients <br />
            <span className="italic font-bold">Love</span> Two Fold
          </h2>

          <StaggerContainer staggerChildren={0.1} className="space-y-6 pt-4">
            {points.map((pt, idx) => (
              <StaggerItem key={idx} className="flex items-start gap-4">
                <span className="text-[var(--accent)] mt-1 shrink-0">
                  <IconCheckAtelier size={16} />
                </span>
                <div>
                  <h4 className="font-serif text-lg sm:text-xl font-semibold text-[var(--ink)]">
                    {pt.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-black font-medium font-sans mt-1 leading-relaxed">
                    {pt.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Stats Line */}
          <div className="flex items-center gap-8 pt-6 border-t border-[var(--ink-soft)]/15">
            <div>
              <span className="font-serif text-3xl sm:text-4xl text-[#942548] font-bold block leading-none">
                5,000+
              </span>
              <span className="text-[10px] uppercase tracking-wider text-black font-semibold font-sans mt-1.5 block">
                Happy Clients in Dubai
              </span>
            </div>
            <div className="border-l border-[var(--ink-soft)]/15 pl-8">
              <span className="font-serif text-3xl sm:text-4xl text-[#942548] font-bold block leading-none">
                98%
              </span>
              <span className="text-[10px] uppercase tracking-wider text-black font-semibold font-sans mt-1.5 block">
                5-Star Reviews
              </span>
            </div>
          </div>
        </MotionReveal>

        {/* ─── Right Column: Quote Card with Avatar (5 cols, 4px radius, NO BORDER) ─── */}
        <MotionReveal direction="right" delay={0.2} className="lg:col-span-5">
          <div className="p-8 sm:p-10 rounded-[4px] bg-white shadow-[0_16px_40px_rgba(148,37,72,0.08)] space-y-6 border-0">
            <span className="font-serif text-5xl text-[#942548] leading-none block font-semibold opacity-30">
              “
            </span>
            <p className="font-serif text-xl sm:text-2xl text-[var(--ink)] font-normal leading-relaxed italic">
              Our promise is simple: when we step into your home, you receive the calm, meticulous care of a royal dressing room.
            </p>

            <div className="flex items-center gap-4 pt-4 border-t border-[#FBF1EE]">
              <div className="relative w-14 h-14 rounded-full overflow-hidden bg-[#FDE2E8] shrink-0 ring-2 ring-[#942548]/15">
                <Image
                  src="/media/twofold_founder_portrait.webp"
                  alt="Farzana Waheed - Founder"
                  fill
                  sizes="60px"
                  className="object-cover"
                />
              </div>
              <div>
                <h5 className="font-serif text-base text-[#942548] font-semibold">
                  Farzana Waheed
                </h5>
                <span className="text-[10px] uppercase tracking-wider text-black font-semibold font-sans block mt-0.5">
                  Founder & Atelier Director
                </span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/book"
                className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#942548] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#731934] transition-all shadow-md"
              >
                <span>Reserve Consultation</span>
                <IconArrowRight size={14} />
              </Link>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

