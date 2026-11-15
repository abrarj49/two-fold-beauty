"use client";

import { useState } from "react";
import Image from "next/image";
import { IconChevronLeft, IconChevronRight, IconStarJewel } from "@/components/icons/SalonIcons";

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  image: string;
  service: string;
}

const reviews: Testimonial[] = [
  {
    name: "Fatima Al Maktoum",
    role: "Emirati Bride · Palm Jumeirah",
    quote: "Rowda and the Two Fold team turned my bridal morning into pure peace. My makeup stayed pristine through tears and 14 hours of royal celebration. Truly Dubai's most refined mobile atelier.",
    image: "/media/bridal_client_testimonial_portrait.webp",
    service: "Bridal Platinum Ceremony",
  },
  {
    name: "Sophia Henderson",
    role: "Gala Host · Downtown Dubai",
    quote: "The Hollywood waves were architectural yet soft, and the makeup had that effortless Parisian luminescence. The artists were so punctual and discreet in our hotel suite.",
    image: "/media/client_testimonial_portrait_one.webp",
    service: "Hollywood Waves & Red Carpet Glam",
  },
  {
    name: "Dr. Maryam Al Zaabi",
    role: "Bride · Emirates Hills",
    quote: "The organic henna stain was the deepest, richest mahogany I have ever seen. Their single-use hygiene kits gave my entire family complete peace of mind. Absolute perfection.",
    image: "/media/party_makeup_client_testimonial.webp",
    service: "Arabic Bridal Henna & Updo",
  },
];

export default function HomeTestimonials() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const prev = () => {
    setCurrentIdx((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIdx((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const review = reviews[currentIdx];

  return (
    <section className="py-24 sm:py-32 px-6 sm:px-10 bg-[var(--bg)] overflow-hidden">
      <div className="max-w-[var(--max-w)] mx-auto">
        {/* Header */}
        <div className="text-center space-y-3 pb-14">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] font-sans font-semibold block">
            PATRON VOICES
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[var(--primary)] tracking-tight">
            Trusted by Dubai’s <span className="italic font-normal">Most Discerning</span>
          </h2>
        </div>

        {/* Carousel Card (4px radius, NO BORDER) */}
        <div className="max-w-4xl mx-auto rounded-[4px] bg-[var(--surface)] p-8 sm:p-14 shadow-[0_20px_50px_rgba(0,0,0,0.06)] border-0">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 items-center">
            {/* Portrait Image (4 cols, 4px radius) */}
            <div className="md:col-span-4 flex justify-center">
              <div className="relative w-44 sm:w-52 aspect-[3/4] rounded-[4px] overflow-hidden bg-[var(--bg-soft)] shadow-md">
                <Image
                  src={review.image}
                  alt={review.name}
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Testimonial Quote & Navigation (8 cols) */}
            <div className="md:col-span-8 space-y-6">
              {/* Stars */}
              <div className="flex items-center gap-1.5 text-[var(--accent)]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <IconStarJewel key={i} size={15} filled={true} />
                ))}
              </div>

              <p className="font-serif text-xl sm:text-2xl font-light text-[var(--ink)] leading-relaxed italic">
                “{review.quote}”
              </p>

              <div className="pt-2 border-t border-[var(--bg-soft)] flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-lg font-normal text-[var(--primary)]">
                    {review.name}
                  </h4>
                  <span className="text-[11px] text-[var(--ink-soft)] font-sans block mt-0.5">
                    {review.role} · {review.service}
                  </span>
                </div>

                {/* Next/Prev Pill Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={prev}
                    aria-label="Previous review"
                    className="w-9 h-9 rounded-full bg-[var(--bg-soft)] text-[var(--primary)] flex items-center justify-center hover:bg-[var(--accent)] hover:text-white transition-colors"
                  >
                    <IconChevronLeft size={16} />
                  </button>
                  <button
                    onClick={next}
                    aria-label="Next review"
                    className="w-9 h-9 rounded-full bg-[var(--bg-soft)] text-[var(--primary)] flex items-center justify-center hover:bg-[var(--accent)] hover:text-white transition-colors"
                  >
                    <IconChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

