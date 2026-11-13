"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";

interface Testimonial {
  name: string;
  service: string;
  text: string;
  image: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: "Fatima Al-Hashimi",
    service: "Bridal Makeup & Hair Couture",
    text: "Two Fold Beauty made my wedding day absolutely perfect! The team arrived punctually at our suite, set up a flawless Hollywood station, and my makeup lasted through tears and celebration without a single crease. I felt truly celebrated.",
    image: "/media/bridal_client_testimonial_portrait.webp",
    rating: 5,
  },
  {
    name: "Layla Mohammed",
    service: "Henna Artistry & Party Makeup",
    text: "The henna design was breathtakingly intricate, and the party makeup was radiant and natural. I received countless compliments throughout the gala! Having them come to our residence took all the stress away.",
    image: "/media/client_testimonial_portrait_one.webp",
    rating: 5,
  },
  {
    name: "Sara Abdullah",
    service: "Hair Styling & Updos",
    text: "I've tried many luxury salons across Dubai, but Two Fold stands in a league of its own. The personalized attentiveness, hygienic tools, and unmatched artistry are extraordinary. Will never book anyone else.",
    image: "/media/party_makeup_client_testimonial.webp",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto rotate testimonials every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = testimonials[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-24 sm:py-36 px-6 sm:px-8 bg-[#FBF1EE] border-t border-[#C8A49F]/20 relative overflow-hidden">
      {/* Subtle Background Quote Mark Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-5 text-[#4D0E13]">
        <Quote className="w-80 h-80" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <SectionLabel text="Client Praise" alignment="center" />
        <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#4D0E13] tracking-tight mb-16">
          Words of Appreciation
        </h2>

        {/* Centered Large Serif Quote Box */}
        <div className="min-h-[220px] flex items-center justify-center">
          <blockquote className="font-serif text-xl sm:text-3xl md:text-4xl font-light text-[#2A0A0D] leading-relaxed transition-all duration-500">
            “{current.text}”
          </blockquote>
        </div>

        {/* Client Avatar, Stars, Name & Service */}
        <div className="mt-10 flex flex-col items-center">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#C8A49F] mb-4 shadow-md">
            <Image
              src={current.image}
              alt={current.name}
              fill
              className="object-cover"
            />
          </div>

          {/* 5 Stars */}
          <div className="flex items-center gap-1 mb-2 text-[#B88A6A]">
            {[...Array(current.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>

          <h4 className="font-serif text-lg font-medium text-[#4D0E13]">
            {current.name}
          </h4>
          <p className="text-xs uppercase tracking-widest text-[#C8A49F] font-sans mt-0.5">
            {current.service} · Dubai
          </p>
        </div>

        {/* Carousel Dots & Controls (Wonder-style) */}
        <div className="flex items-center justify-center gap-6 mt-12">
          <button
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full border border-[#C8A49F]/40 flex items-center justify-center text-[#4D0E13] hover:bg-[#4D0E13] hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`transition-all duration-300 rounded-full ${
                  currentIndex === i
                    ? "w-8 h-2 bg-[#4D0E13]"
                    : "w-2 h-2 bg-[#C8A49F]/50 hover:bg-[#C8A49F]"
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full border border-[#C8A49F]/40 flex items-center justify-center text-[#4D0E13] hover:bg-[#4D0E13] hover:text-white transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

