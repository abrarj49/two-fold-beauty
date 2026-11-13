import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MessageCircle, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="relative bg-[#4D0E13] text-[#FBF1EE] overflow-hidden pt-20 pb-8">
      {/* Subtle Hairline Motif & Decorative Background Curve */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C8A49F]/30 to-transparent" />
      
      {/* Decorative Botanical / Hair-Strand Curved Accent (from Section 2.1) */}
      <div className="absolute right-0 top-12 w-96 h-96 pointer-events-none opacity-5">
        <svg viewBox="0 0 200 200" className="w-full h-full stroke-[#C8A49F] fill-none" strokeWidth="0.5">
          <path d="M 0 100 C 50 20, 150 180, 200 100 C 150 20, 50 180, 0 100 Z" />
          <path d="M 20 100 C 60 40, 140 160, 180 100" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16 border-b border-[#C8A49F]/15">
          {/* Column 1: Brand & Philosophy (2 Cols wide on desktop) */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="inline-block">
              <div className="relative h-12 w-56">
                <Image
                  src="/brand/logo-white.svg"
                  alt="Two Fold Beauty Salon Dubai"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="text-sm text-[#FBF1EE]/70 max-w-sm leading-relaxed font-sans font-light">
              Luxury home beauty services in Dubai. Bringing high-fashion makeup, bridal hair, intricate henna, and restorative pamper treatments directly to your residence, suite, or venue.
            </p>

            <div className="flex items-center gap-4 text-[#C8A49F]">
              <a
                href="https://instagram.com/twofoldbeauty"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-[#C8A49F]/30 flex items-center justify-center hover:bg-[#C8A49F] hover:text-[#4D0E13] transition-all"
              >
                <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://facebook.com/twofoldbeauty"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-[#C8A49F]/30 flex items-center justify-center hover:bg-[#C8A49F] hover:text-[#4D0E13] transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://wa.me/971505088827"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full border border-[#C8A49F]/30 flex items-center justify-center hover:bg-[#C8A49F] hover:text-[#4D0E13] transition-all"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Signature Services */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[#C8A49F] font-semibold">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs tracking-wider text-[#FBF1EE]/75">
              <li>
                <Link href="/services/makeup" className="hover:text-white transition-colors">
                  Bridal & Party Makeup
                </Link>
              </li>
              <li>
                <Link href="/services/hair" className="hover:text-white transition-colors">
                  Hair Styling & Updos
                </Link>
              </li>
              <li>
                <Link href="/services/henna" className="hover:text-white transition-colors">
                  Bridal & Arabic Henna
                </Link>
              </li>
              <li>
                <Link href="/services/manicure-pedicure" className="hover:text-white transition-colors">
                  Manicure & Pedicure
                </Link>
              </li>
              <li>
                <Link href="/services/waxing-threading" className="hover:text-white transition-colors">
                  Waxing & Threading
                </Link>
              </li>
              <li>
                <Link href="/services/facial" className="hover:text-white transition-colors">
                  Facial Treatments
                </Link>
              </li>
              <li>
                <Link href="/services/kids-packages" className="hover:text-white transition-colors">
                  Kids Pamper & Packages
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigation & Discover */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[#C8A49F] font-semibold">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs tracking-wider text-[#FBF1EE]/75">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  Our Story & Promise
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-white transition-colors">
                  Curated Packages
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Portfolio Gallery
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-white transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Locations
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-[#C8A49F]/50 hover:text-[#C8A49F] transition-colors">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[#C8A49F] font-semibold">
              Contact & Hours
            </h4>
            <div className="space-y-3 text-xs text-[#FBF1EE]/75">
              <p className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C8A49F] shrink-0 mt-0.5" />
                <a href="tel:+971505088827" className="hover:text-white transition-colors">
                  +971 50 508 8827
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#C8A49F] shrink-0 mt-0.5" />
                <a
                  href="https://wa.me/971505088827"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp Fast Response
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#C8A49F] shrink-0 mt-0.5" />
                <a href="mailto:contact@twofoldbeauty.ae" className="hover:text-white transition-colors">
                  contact@twofoldbeauty.ae
                </a>
              </p>
              <div className="pt-2 text-[11px] leading-relaxed text-[#C8A49F]/80">
                <p className="font-semibold text-[#FFF9F6]">Working Hours:</p>
                <p>7 Days a Week</p>
                <p>9:00 AM – 9:00 PM</p>
                <p className="text-white/50 italic">(Early hours available for bridal events)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#FBF1EE]/50 tracking-wider">
          <p>© {currentYear} Two Fold Beauty Salon. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="w-1 h-1 rounded-full bg-[#C8A49F]/40" />
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>

        {/* Giant Cropped "TWO FOLD" Wordmark at bottom (from Section 7.2 #12) */}
        <div className="relative mt-8 select-none pointer-events-none opacity-[0.06] overflow-hidden text-center">
          <span className="font-serif text-[18vw] leading-none font-bold uppercase tracking-tight text-[#FFF9F6] block translate-y-6">
            TWO FOLD
          </span>
        </div>
      </div>
    </footer>
  );
}

