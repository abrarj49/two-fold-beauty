"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconPlus, IconMinus, IconWhatsApp } from "@/components/icons/SalonIcons";
import { MotionReveal } from "@/components/motion/MotionReveal";
import SectionLabel from "@/components/ui/SectionLabel";

const faqs = [
  {
    q: "How does your mobile beauty service work across Dubai?",
    a: "Our certified artists arrive directly at your home, villa, or hotel anywhere in Dubai. We carry complete professional salon setups including lighting, hygiene kits, and top cosmetics. You only need a comfortable place to sit.",
  },
  {
    q: "Are bridal trial sessions included with packages?",
    a: "Yes! All Two Fold bridal packages include a complimentary full-look trial session. We test your chosen makeup and hairstyle beforehand so you feel 100% confident on your wedding day.",
  },
  {
    q: "What cleanliness and hygiene standards do you follow?",
    a: "We adhere to strict hospital-grade sterilization protocols licensed by Dubai DET. Every client receives brand-new single-use mascara wands, lip applicators, sanitized brushes, and sealed nail kits.",
  },
  {
    q: "Which cosmetic and hair styling brands do you carry?",
    a: "Our master kits feature 100% original prestige cosmetics: Dior Beauty, Charlotte Tilbury, NARS, Chanel, Huda Beauty, Dyson styling tools, and OPI/Gelish nail systems.",
  },
  {
    q: "How far in advance should I reserve my appointment?",
    a: "For weddings and large bridal parties, we recommend booking 2 to 4 weeks in advance. For everyday hair, party glam, or nail appointments, 24 to 48 hours notice is usually sufficient.",
  },
];

export default function HomeFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="relative py-16 sm:py-24 px-6 sm:px-10 bg-[#FFF5F7] overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        {/* Centered Header */}
        <MotionReveal className="text-center max-w-2xl mx-auto space-y-3">
          <SectionLabel text="Help & FAQ" alignment="center" />
          <h2 className="font-serif text-3xl sm:text-5xl font-medium sm:font-semibold text-[#942548] tracking-tight">
            Frequently Asked <span className="italic font-normal">Questions</span>
          </h2>
          <p className="text-xs sm:text-sm text-black font-medium font-sans leading-relaxed max-w-lg mx-auto">
            Everything you need to know about our mobile beauty appointments, bridal trials, and hygiene standards in Dubai.
          </p>
        </MotionReveal>

        {/* ─── Centered Accordion ─── */}
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;

            return (
              <div
                key={idx}
                className="bg-white rounded-[4px] overflow-hidden shadow-sm transition-all border-0"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-serif text-lg sm:text-xl font-medium text-[#942548]"
                >
                  <span>{faq.q}</span>
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                    isOpen ? "bg-[#942548] text-white" : "bg-[#FDE2E8] text-[#942548]"
                  }`}>
                    {isOpen ? <IconMinus size={14} /> : <IconPlus size={14} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-black font-medium font-sans leading-relaxed border-t border-[#FBF1EE]">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* ─── Bottom WhatsApp Concierge Inquiry Callout ─── */}
        <MotionReveal className="text-center pt-6 max-w-lg mx-auto space-y-4">
          <p className="text-xs sm:text-sm text-black font-medium font-sans leading-relaxed">
            Have another question or custom inquiry? Message our concierge desk directly on WhatsApp anytime.
          </p>
          <a
            href="https://wa.me/971527605106?text=Hello%20Two%20Fold%20Beauty%2C%20I%20have%20an%20inquiry%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] text-white text-xs uppercase tracking-widest font-semibold hover:opacity-95 transition-all shadow-md"
          >
            <IconWhatsApp size={16} />
            <span>Message on WhatsApp</span>
          </a>
        </MotionReveal>
      </div>
    </section>
  );
}
