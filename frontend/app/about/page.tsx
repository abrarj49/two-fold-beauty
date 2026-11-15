import PageHero from "@/components/media/PageHero";
import pagesData from "@/data/pages.json";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "About Us | Two Fold Beauty Salon Dubai",
  description:
    "An unhurried luxury parlour bringing private mobile artistry across Dubai. Discover the Two Fold story and our heritage of bespoke couture beauty.",
};

export default function AboutPage() {
  const aboutData = pagesData.about;

  const parlourValues = [
    "UNHURRIED LUXURY",
    "BESPOKE COUTURE ARTISTRY",
    "HOSPITAL-GRADE STERILIZATION",
    "LICENSED DED DUBAI",
    "CRUELTY-FREE PRESTIGE FORMULAS",
    "RESIDENCE & HOTEL SUITE SERVICE",
  ];

  return (
    <div className="w-full bg-[var(--bg)] min-h-screen">
      {/* ─── 1. Siella-Inspired About PageHero (Video/Image behind Giant Script Title) ─── */}
      <PageHero
        media={aboutData.hero as any}
        scriptTitle={aboutData.title.script}
        subtitle={aboutData.title.subtitle}
        statement={aboutData.statement}
      />

      {/* ─── 2. Values Marquee Band (Siella Reference #2) ─── */}
      <section className="py-8 bg-[var(--bg-soft)] text-[var(--primary)] text-xs font-sans uppercase tracking-[0.28em] font-semibold overflow-hidden border-0">
        <div className="marquee">
          <div className="marquee__track">
            {Array.from({ length: 4 }).map((_, repeatIdx) => (
              <div key={repeatIdx} className="inline-flex items-center gap-10">
                {parlourValues.map((val, idx) => (
                  <span key={idx} className="inline-flex items-center gap-10">
                    <span>{val}</span>
                    <span className="text-[var(--accent)] font-serif text-sm">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. Story Narrative Preview Block ─── */}
      <section className="py-24 px-6 sm:px-10 max-w-4xl mx-auto text-center space-y-6">
        <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--accent)] font-sans font-semibold block">
          THE TWO FOLD PROMISE
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-light text-[var(--primary)] tracking-tight">
          Where Couture Beauty Meets Private Sanctuary
        </h2>
        <p className="text-sm sm:text-base text-[var(--ink-soft)] font-sans leading-relaxed font-light">
          Whether preparing for a royal wedding, an evening gala at the Opera, or a restorative weekend spa ritual, Two Fold arrives at your doorstep equipped with couture makeup kits, salon-grade styling tools, and organic henna pastes.
        </p>

        <div className="pt-4 flex items-center justify-center gap-4">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[var(--primary)] text-[var(--primary-ink)] text-xs uppercase tracking-widest font-medium hover:bg-[var(--primary-hover)] transition-all"
          >
            <span>Explore Salon Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/"
            className="px-6 py-3.5 rounded-full bg-[var(--surface)] text-[var(--primary)] text-xs uppercase tracking-widest font-medium hover:bg-[var(--bg-soft)] transition-all"
          >
            Return to Atelier
          </Link>
        </div>
      </section>
    </div>
  );
}
