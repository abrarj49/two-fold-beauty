"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { IconWhatsApp } from "@/components/icons/SalonIcons";
import SectionLabel from "@/components/ui/SectionLabel";

interface FaqItem {
  id: string;
  num: string;
  question: string;
  answer: string;
}

const packageFaqs: FaqItem[] = [
  {
    id: "booking",
    num: "01",
    question: "How do I book a beauty package?",
    answer:
      "Booking is seamless and unhurried. You can reserve instantly through our online booking page, speak with our atelier concierge on WhatsApp (+971 52 760 5106), or email us at farzanawaheed1984@gmail.com. We recommend reserving 2–3 weeks in advance for bridal packages and 24–48 hours ahead for party glam.",
  },
  {
    id: "cancellation",
    num: "02",
    question: "What is your cancellation & rescheduling policy?",
    answer:
      "We require 48 hours advance notice for standard packages to receive a full refund or free rescheduling. For bespoke bridal packages, we kindly request at least 7 days advance notice due to the dedicated multi-artist scheduling and kit preparation involved.",
  },
  {
    id: "home-service",
    num: "03",
    question: "Do you provide mobile home service anywhere in Dubai?",
    answer:
      "Yes, absolutely. Our licensed artists arrive directly at your private villa, residence, or luxury hotel suite anywhere across Dubai — including Palm Jumeirah, Downtown, Dubai Marina, Emirates Hills, and Dubai Hills Estate. We bring professional vanity lighting, styling chairs, and sanitized kits.",
  },
  {
    id: "payment",
    num: "04",
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit/debit cards, Apple Pay, secure bank transfers, and cash upon arrival. For bridal ceremony packages, a 50% booking deposit secures your exclusive date on our calendar, with the remaining balance settled on the event day.",
  },
  {
    id: "trials",
    num: "05",
    question: "Are bridal trial sessions included in bridal packages?",
    answer:
      "Yes! Every Two Fold Bridal Package includes a complimentary full trial session. We test cosmetic skin preps, sculpt your bridal updo or Hollywood waves, and try veil placement so you feel 100% confident for your wedding walk.",
  },
  {
    id: "group",
    num: "06",
    question: "Can my bridesmaids and family get ready together?",
    answer:
      "Yes! We frequently style bridal parties of 4 to 12+ guests. We dispatch synchronized teams of makeup artists, hairstylists, and henna experts so everyone is pampered together without any morning rush.",
  },
];

export default function PackagesFaq() {
  const [openId, setOpenId] = useState<string | null>("booking");

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-16 sm:py-24 px-6 sm:px-8 max-w-4xl mx-auto">
      {/* Centered Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-14">
        <SectionLabel text="Package Questions" alignment="center" />
        <h2 className="font-serif text-3xl sm:text-5xl font-medium sm:font-semibold text-[#942548] tracking-tight">
          Everything You Need <span className="italic font-normal">To Know</span>
        </h2>
        <p className="text-xs sm:text-sm text-black font-medium font-sans leading-relaxed max-w-lg mx-auto">
          Transparent pricing, zero hidden travel fees, and hospital-grade hygiene delivered directly to your doorstep across Dubai.
        </p>
      </div>

      {/* Centered Accordion */}
      <div className="max-w-3xl mx-auto space-y-3">
        {packageFaqs.map((faq) => {
          const isOpen = openId === faq.id;

          return (
            <div
              key={faq.id}
              className="bg-white rounded-[4px] overflow-hidden shadow-sm transition-all border-0"
            >
              <button
                type="button"
                onClick={() => toggle(faq.id)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-serif text-lg sm:text-xl font-medium text-[#942548]"
              >
                <span>{faq.question}</span>
                <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${isOpen ? "bg-[#942548] text-white" : "bg-[#FDE2E8] text-[#942548]"
                  }`}>
                  {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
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
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Bottom WhatsApp Concierge Inquiry Callout */}
      <div className="text-center pt-10 max-w-lg mx-auto space-y-4">
        <p className="text-xs sm:text-sm text-black font-medium font-sans leading-relaxed">
          Have another question or custom inquiry? Message our concierge desk directly on WhatsApp anytime.
        </p>
        <a
          href="https://wa.me/971527605106?text=Hello%20Two%20Fold%20Beauty%2C%20I%20have%20an%20inquiry%20about%20your%20beauty%20packages."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] text-white text-xs uppercase tracking-widest font-semibold hover:opacity-95 transition-all shadow-md"
        >
          <IconWhatsApp size={16} />
          <span>Message on WhatsApp</span>
        </a>
      </div>
    </section>
  );
}
