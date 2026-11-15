"use client";

import { useState } from "react";
import Image from "next/image";
import { IconPlus, IconMinus, IconWhatsApp } from "@/components/icons/SalonIcons";

interface FaqItem {
  q: string;
  a: string;
}

const faqs: FaqItem[] = [
  {
    q: "How does your mobile beauty service work across Dubai?",
    a: "Our certified artists arrive directly at your private villa, apartment, or hotel suite across Dubai. We carry complete professional salon setups including lighting, sanitation kits, and Paris-grade cosmetics. You only need a chair and a mirror.",
  },
  {
    q: "Are bridal trial sessions complimentary?",
    a: "Yes. Every Two Fold Bridal Package includes a dedicated pre-wedding trial session where we test hairstyles, veil attachments, and couture makeup combinations until you are 100% delighted.",
  },
  {
    q: "What hygiene and sterilization standards do you follow?",
    a: "We adhere to hospital-grade DED Dubai health protocols: individual disposable sponges, sealed mascara wands, sanitized brushes, and single-use henna cones. Your safety and skin wellness are paramount.",
  },
  {
    q: "Which cosmetic and hair styling brands do you carry?",
    a: "Our master kits feature exclusively genuine prestige formulations: Charlotte Tilbury, Dior Backstage, Chanel, NARS, Huda Beauty, Dyson Supersonic tools, and Moroccan organic oils.",
  },
  {
    q: "Can I book multiple artists for a large wedding party?",
    a: "Absolutely. For bridal entourages, gala events, or corporate bookings, we deploy a coordinated team of hair stylists, makeup artists, and henna artisans to ensure everyone is ready on time.",
  },
];

export default function HomeFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-24 sm:py-32 px-6 sm:px-10 bg-[var(--bg)]">
      <div className="max-w-[var(--max-w)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* ─── Left: Heading + Person Card (5 cols, Makeupy reference) ─── */}
        <div className="lg:col-span-5 space-y-6">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] font-sans font-semibold block">
            CLIENT CONCIERGE
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[var(--primary)] tracking-tight">
            Frequently Asked <br />
            <span className="italic font-normal">Questions</span>
          </h2>
          <p className="text-xs sm:text-sm text-[var(--ink-soft)] font-sans font-light leading-relaxed">
            Have questions about timings, suite preparations, or custom packages? Our lead concierge is always available.
          </p>

          {/* Person Card (4px radius, NO BORDER) */}
          <div className="p-6 rounded-[4px] bg-[var(--surface)] shadow-[0_12px_36px_rgba(0,0,0,0.05)] space-y-4 border-0">
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 rounded-full overflow-hidden bg-[var(--bg-soft)] shrink-0">
                <Image
                  src="/media/owner_rowda_sultan_portrait.webp"
                  alt="Rowda Sultan"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="font-serif text-lg text-[var(--primary)] font-medium">
                  Rowda Sultan
                </h4>
                <span className="text-[11px] text-[var(--ink-soft)] font-sans block">
                  Lead Artist & Concierge
                </span>
              </div>
            </div>

            <p className="text-xs text-[var(--ink-soft)] font-sans font-light leading-relaxed">
              “Need advice on bridal timelines or skin prep before your big day? Message me directly on WhatsApp.”
            </p>

            <a
              href="https://wa.me/971505088827?text=Hello%20Two%20Fold%2C%20I%20have%20a%20question%20about%20your%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[var(--bg-soft)] text-[var(--primary)] text-xs uppercase tracking-wider font-semibold hover:bg-[var(--accent)] hover:text-white transition-all"
            >
              <IconWhatsApp size={16} />
              <span>Ask Anything on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* ─── Right: Accordion (7 cols, 4px radius, NO BORDER) ─── */}
        <div className="lg:col-span-7 space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;

            return (
              <div
                key={idx}
                className="rounded-[4px] bg-[var(--surface)] overflow-hidden shadow-sm transition-all border-0"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-serif text-lg sm:text-xl font-normal text-[var(--primary)]"
                >
                  <span>{faq.q}</span>
                  <span className="w-8 h-8 rounded-full bg-[var(--bg-soft)] text-[var(--primary)] flex items-center justify-center shrink-0">
                    {isOpen ? <IconMinus size={14} /> : <IconPlus size={14} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[var(--ink-soft)] font-sans font-light leading-relaxed border-t border-[var(--bg-soft)]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

