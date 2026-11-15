"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  IconArrowRight,
  IconWhatsApp,
  IconInstagram,
  IconMail,
  IconPhone,
} from "@/components/icons/SalonIcons";

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[var(--bg)] pt-28 pb-12 overflow-hidden">
      {/* ─── Background Grayscale Blurred Salon Photo (Omila Reference) ─── */}
      <div className="absolute inset-0 pointer-events-none opacity-20 filter grayscale blur-sm overflow-hidden">
        <Image
          src="/media/salon_ambiance_interior_shot.webp"
          alt="Two Fold Beauty Salon Atmosphere"
          fill
          className="object-cover"
          loading="lazy"
        />
      </div>

      <div className="max-w-[var(--max-w)] mx-auto px-6 sm:px-10 relative z-10">
        {/* ─── Giant Signature Script Word Overlapping Top Edge of Footer Card ─── */}
        <div className="relative w-full flex items-center justify-center -mb-8 sm:-mb-14 select-none pointer-events-none z-20">
          <span className="font-script text-[clamp(4.5rem,14vw,11rem)] text-[var(--accent-2)]/85 leading-none filter drop-shadow-md">
            Beauty Salon
          </span>
        </div>

        {/* ─── Floating Footer Card: 4px Radius, NO Border (Omila Reference 7&8) ─── */}
        <div className="rounded-[4px] bg-[var(--footer-bg)] text-[var(--footer-ink)] p-8 sm:p-14 shadow-[0_24px_60px_rgba(0,0,0,0.14)] relative z-10 border-0">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Col 1: Contact & Working Hours (4 cols) */}
            <div className="md:col-span-4 space-y-4">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[var(--accent)] font-sans font-semibold block">
                ATELIER CONCIERGE
              </span>
              <h4 className="font-serif text-2xl font-light text-[var(--footer-ink)]">
                Direct Mobile Booking
              </h4>
              <p className="text-xs text-[var(--footer-ink)]/75 font-sans leading-relaxed">
                Operating 7 days a week delivering bespoke private sessions to suites, villas, and residences across Dubai.
              </p>

              <div className="space-y-2 pt-2 text-xs font-sans">
                <div className="flex items-center gap-2.5 text-[var(--footer-ink)]/90">
                  <IconPhone size={15} className="text-[var(--accent)]" />
                  <span>+971 50 508 8827</span>
                </div>
                <div className="flex items-center gap-2.5 text-[var(--footer-ink)]/90">
                  <IconMail size={15} className="text-[var(--accent)]" />
                  <span>concierge@twofoldbeauty.ae</span>
                </div>
              </div>
            </div>

            {/* Col 2: Brand, Blurb & Social Filled Circles (4 cols) */}
            <div className="md:col-span-4 space-y-4 text-center md:border-x md:border-[var(--footer-ink)]/10 md:px-6">
              <div className="w-10 h-10 rounded-full bg-[var(--primary)] text-[var(--accent)] flex items-center justify-center font-serif text-base font-semibold mx-auto shadow-sm">
                TF
              </div>
              <h3 className="font-serif text-2xl font-light tracking-wide text-[var(--footer-ink)]">
                Two Fold Beauty Salon
              </h3>
              <p className="text-xs text-[var(--footer-ink)]/70 font-sans leading-relaxed max-w-xs mx-auto">
                Bespoke parlour artistry folded into your personal sanctuary. Paris-grade cosmetics, organic henna, and couture hair.
              </p>

              {/* Social Circles (Filled, NO OUTLINES) */}
              <div className="flex items-center justify-center gap-3 pt-2">
                <a
                  href="https://wa.me/971505088827"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-8 h-8 rounded-full bg-[var(--primary)] text-[var(--footer-ink)] flex items-center justify-center hover:bg-[var(--accent)] hover:text-white transition-all"
                >
                  <IconWhatsApp size={16} />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full bg-[var(--primary)] text-[var(--footer-ink)] flex items-center justify-center hover:bg-[var(--accent)] hover:text-white transition-all text-xs font-semibold"
                >
                  <IconInstagram size={16} />
                </a>
              </div>
            </div>

            {/* Col 3: Quick Navigation Pages (4 cols) */}
            <div className="md:col-span-4 space-y-4">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[var(--accent)] font-sans font-semibold block">
                EXPLORE ATELIER
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs font-sans">
                <Link href="/" className="hover:text-[var(--accent-2)] transition-colors py-1">
                  Home
                </Link>
                <Link href="/services" className="hover:text-[var(--accent-2)] transition-colors py-1">
                  Services
                </Link>
                <Link href="/packages" className="hover:text-[var(--accent-2)] transition-colors py-1">
                  Packages
                </Link>
                <Link href="/about" className="hover:text-[var(--accent-2)] transition-colors py-1">
                  About Us
                </Link>
                <Link href="/gallery" className="hover:text-[var(--accent-2)] transition-colors py-1">
                  Gallery
                </Link>
                <Link href="/book" className="hover:text-[var(--accent-2)] transition-colors py-1 font-semibold text-[var(--accent-2)]">
                  Book Session
                </Link>
              </div>

              {/* Newsletter Single Filled Input + Arrow */}
              <div className="pt-3">
                <span className="text-[10px] uppercase tracking-wider text-[var(--accent)] block mb-1.5 font-semibold">
                  Privé Newsletter
                </span>
                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="flex items-center gap-1.5"
                >
                  <input
                    type="email"
                    placeholder="Enter your email"
                    aria-label="Your email address"
                    className="flex-1 bg-[var(--primary)] text-[var(--footer-ink)] text-xs px-3.5 py-2.5 rounded-[4px] border-0 outline-0 placeholder:text-[var(--footer-ink)]/40 focus:ring-1 focus:ring-[var(--accent)]"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="w-9 h-9 rounded-[4px] bg-[var(--accent)] text-[var(--primary)] flex items-center justify-center hover:bg-[var(--accent-2)] transition-colors shrink-0"
                  >
                    <IconArrowRight size={14} />
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Bottom Copyright & Legal Links */}
          <div className="mt-10 pt-6 border-t border-[var(--footer-ink)]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[var(--footer-ink)]/55 font-sans">
            <p>© 2026 Two Fold Beauty Salon LLC. Licensed by DED Dubai. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link href="/terms" className="hover:text-[var(--footer-ink)] transition-colors">
                Terms of Service
              </Link>
              <Link href="/privacy" className="hover:text-[var(--footer-ink)] transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Back to Top Filled Round Button (appears after 600px scroll) ─── */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-16 right-4 sm:bottom-6 sm:right-6 z-40 w-10 h-10 rounded-full bg-[var(--primary)] text-white shadow-lg flex items-center justify-center hover:opacity-90 transition-all"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="19" x2="12" y2="5" />
            <polyline points="5 12 12 5 19 12" />
          </svg>
        </button>
      )}
    </footer>
  );
}
