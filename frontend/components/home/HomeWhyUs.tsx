"use client";

import Image from "next/image";
import Link from "next/link";
import { IconArrowRight } from "@/components/icons/SalonIcons";

export default function HomeWhyUs() {
  const points = [
    {
      title: "Paris & Milan Cosmetic Formulations",
      desc: "We exclusively curate Chanel, Dior, NARS, and Charlotte Tilbury prestige kits for flawless longevity.",
    },
    {
      title: "Meticulous Hospital-Grade Sterilization",
      desc: "Sealed single-use applicators, disposable sponges, and ultrasonic brush sanitation before every appointment.",
    },
    {
      title: "Discreet Hotel Suite & Villa Service",
      desc: "Our artists arrive punctually with custom vanity lighting, salon chairs, and quiet professionalism.",
    },
    {
      title: "Complimentary Bridal Trial Sessions",
      desc: "Included with every bridal package to ensure your wedding ceremony look is tested to absolute perfection.",
    },
  ];

  return (
    <section className="py-24 sm:py-32 px-6 sm:px-10 bg-[var(--bg)]">
      <div className="max-w-[var(--max-w)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* ─── Left Column: Checklist with ✦ Markers (7 cols) ─── */}
        <div className="lg:col-span-7 space-y-6">
          <span className="text-[10px] uppercase tracking-[0.28em] text-[var(--accent)] font-sans font-semibold block">
            THE TWO FOLD DISTINCTION
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[var(--primary)] tracking-tight">
            Why Discerning Clients <br />
            <span className="italic">Choose</span> Two Fold
          </h2>

          <div className="space-y-6 pt-4">
            {points.map((pt, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <span className="text-[var(--accent)] font-serif text-base mt-0.5 shrink-0">
                  ✦
                </span>
                <div>
                  <h4 className="font-serif text-lg sm:text-xl font-normal text-[var(--ink)]">
                    {pt.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--ink-soft)] font-sans font-light mt-1 leading-relaxed">
                    {pt.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Stats Line */}
          <div className="flex items-center gap-8 pt-6 border-t border-[var(--ink-soft)]/15">
            <div>
              <span className="font-serif text-3xl sm:text-4xl text-[var(--primary)] font-light block leading-none">
                5,000+
              </span>
              <span className="text-[10px] uppercase tracking-wider text-[var(--ink-soft)] font-sans font-semibold mt-1 block">
                Private Sessions Delivered
              </span>
            </div>
            <div className="border-l border-[var(--ink-soft)]/15 pl-8">
              <span className="font-serif text-3xl sm:text-4xl text-[var(--primary)] font-light block leading-none">
                98%
              </span>
              <span className="text-[10px] uppercase tracking-wider text-[var(--ink-soft)] font-sans font-semibold mt-1 block">
                Satisfied Repeat Clients
              </span>
            </div>
          </div>
        </div>

        {/* ─── Right Column: Quote Card with Avatar (5 cols, 4px radius, NO BORDER) ─── */}
        <div className="lg:col-span-5">
          <div className="p-8 sm:p-10 rounded-[4px] bg-[var(--surface)] shadow-[0_16px_40px_rgba(0,0,0,0.06)] space-y-6 border-0">
            <span className="font-serif text-5xl text-[var(--accent)] leading-none block font-light">
              “
            </span>
            <p className="font-serif text-xl sm:text-2xl text-[var(--ink)] font-light leading-relaxed italic">
              Our standard is simple: when we step into your suite, you receive the calm, meticulous artistry of a royal dressing room.
            </p>

            <div className="flex items-center gap-4 pt-4 border-t border-[var(--bg-soft)]">
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-[var(--bg-soft)] shrink-0">
                <Image
                  src="/media/owner_rowda_sultan_portrait.webp"
                  alt="Founder & Lead Artist"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h5 className="font-serif text-base text-[var(--primary)] font-medium">
                  Rowda Sultan
                </h5>
                <span className="text-[10px] uppercase tracking-wider text-[var(--ink-soft)] font-sans block">
                  Lead Artist & Founder
                </span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/book"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[var(--primary)] text-[var(--primary-ink)] text-xs uppercase tracking-widest font-semibold hover:bg-[var(--primary-hover)] transition-all"
              >
                <span>Reserve Consultation</span>
                <IconArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

