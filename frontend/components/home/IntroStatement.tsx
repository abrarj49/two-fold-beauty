"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/components/ui/SectionLabel";

export default function IntroStatement() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!textRef.current) return;

    const words = textRef.current.querySelectorAll(".reveal-word");

    gsap.fromTo(
      words,
      { color: "rgba(200, 164, 159, 0.35)" },
      {
        color: "#942548",
        stagger: 0.05,
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 75%",
          end: "bottom 35%",
          scrub: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const statement =
    "Two Fold was founded in Dubai with an unhurried vision to bring luxury spa and bespoke artistry directly to your sanctuary. We celebrate every woman's singular elegance, blending timeless Middle Eastern traditions with modern runway craftsmanship.";

  return (
    <section
      ref={containerRef}
      className="py-14 sm:py-36 px-6 sm:px-8 bg-[#FBF1EE] relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto text-center">
        <SectionLabel text="The Two Fold Philosophy" alignment="center" />

        <p
          ref={textRef}
          className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.3] font-normal tracking-tight mt-8"
        >
          {statement.split(" ").map((word, i) => {
            const isItalic = word.toLowerCase().includes("singular");
            return (
              <span
                key={i}
                className={`reveal-word inline-block mr-2 sm:mr-3 transition-colors ${
                  isItalic ? "italic font-light text-[#B88A6A] font-serif" : ""
                }`}
              >
                {word}
              </span>
            );
          })}
        </p>

        {/* Small Supporting Detail / Seal */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-xs text-black font-medium font-sans tracking-widest uppercase">
          <span>Licensed by DED Dubai</span>
          <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#C8A49F]" />
          <span>Hotel, Home & Suite Care</span>
          <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#C8A49F]" />
          <span>Premium International Brands</span>
        </div>
      </div>
    </section>
  );
}

