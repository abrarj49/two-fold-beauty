"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import AnnouncementBar from "./AnnouncementBar";
import { IconChevronDown, IconArrowRight } from "@/components/icons/SalonIcons";
import { X, ShieldCheck } from "lucide-react";

interface CategoryPreview {
  name: string;
  slug: string;
  tagline: string;
  priceFrom: string;
  image: string;
}

const serviceCategories: CategoryPreview[] = [
  {
    name: "Makeup Artistry",
    slug: "makeup",
    tagline: "Bridal couture, photoshoot, and royal gala glam.",
    priceFrom: "From AED 250",
    image: "/media/makeup_service_close_up_shot.webp",
  },
  {
    name: "Hair Styling",
    slug: "hair",
    tagline: "Romantic Hollywood waves, textured updos, and veil setting.",
    priceFrom: "From AED 200",
    image: "/media/bridal_hair_styling_updo.webp",
  },
  {
    name: "Henna Artistry",
    slug: "henna",
    tagline: "Organic dark-stain bridal mandalas and floral wrist flows.",
    priceFrom: "From AED 200",
    image: "/media/arabic_bridal_henna_design.webp",
  },
  {
    name: "Manicure & Pedicure",
    slug: "manicure-pedicure",
    tagline: "Russian gel technique, builder gel extensions, and spa foot care.",
    priceFrom: "From AED 120",
    image: "/media/nails_manicure_pedicure_hero.webp",
  },
  {
    name: "Facial Care",
    slug: "facial",
    tagline: "Hydra-glow deep cleansing, lymphatic drainage, and lifting massage.",
    priceFrom: "From AED 180",
    image: "/media/facial_treatment_home_spa_hero.webp",
  },
  {
    name: "Waxing & Threading",
    slug: "waxing-threading",
    tagline: "Gentle fruit wax, Brazilian ritual, and silk brow contouring.",
    priceFrom: "From AED 150",
    image: "/media/waxing_home_service_hero.webp",
  },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryPreview>(
    serviceCategories[0]
  );
  const lastScrollY = useRef(0);

  // Scroll logic
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);

      if (currentY > 150 && currentY > lastScrollY.current + 8) {
        setHidden(true);
        setMegaOpen(false);
      } else if (currentY < lastScrollY.current - 8) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMegaOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services", hasDropdown: true },
    { name: "Packages", href: "/packages" },
    { name: "Gallery", href: "/gallery" },
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${hidden ? "-translate-y-full" : "translate-y-0"
          }`}
      >
        {/* Top Announcement Strip */}
        <AnnouncementBar />

        {/* ─── Main Navigation Bar: Row = Logo (1st) → Menu (2nd) → Button (3rd) ─── */}
        <div
          className={`w-full transition-all duration-300 ${scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_4px_20px_rgba(77,14,19,0.06)] py-2.5"
            : "bg-white py-3.5 shadow-xs border-b border-[#C8A49F]/15"
            }`}
        >
          <div className="max-w-[var(--max-w)] mx-auto px-6 sm:px-10 flex items-center justify-between">

            {/* 1. FIRST IN ROW: Logo on Left */}
            <Link
              href="/"
              className="flex items-center shrink-0 transition-opacity hover:opacity-85 mr-6"
              aria-label="Two Fold Beauty Salon Home"
            >
              <Image
                src="/brand/svg/wine/logo-horizontal_wine.svg"
                alt="Two Fold Beauty Salon"
                width={170}
                height={44}
                priority
                unoptimized
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </Link>

            {/* 2. SECOND IN ROW: Menu Links with Under-Dot on Hover & Bold Active */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-sans uppercase tracking-[0.15em]">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href));

                if (link.hasDropdown) {
                  return (
                    <div
                      key={link.name}
                      onMouseEnter={() => setMegaOpen(true)}
                      className="relative py-2"
                    >
                      <button
                        type="button"
                        onClick={() => setMegaOpen(!megaOpen)}
                        className={`group relative flex items-center gap-1.5 transition-colors ${isActive || megaOpen
                          ? "font-bold text-[#942548]"
                          : "font-medium text-black hover:text-[#942548]"
                          }`}
                      >
                        <span>{link.name}</span>
                        <IconChevronDown
                          size={12}
                          className={`transition-transform duration-200 ${megaOpen ? "rotate-180 text-[#942548]" : "text-[#C8A49F]"
                            }`}
                        />
                      </button>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`py-2 transition-colors ${isActive
                      ? "font-bold text-[#942548]"
                      : "font-medium text-black hover:text-[#942548]"
                      }`}
                  >
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* 3. THIRD IN ROW: Original WhatsApp Icon + Book Now Action Button */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              {/* Original Brand WhatsApp Button (Real WhatsApp Green & SVG Logo) */}
              <a
                href="https://wa.me/971527605106"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Direct WhatsApp Concierge"
                title="Direct WhatsApp Concierge"
                className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:bg-[#20ba59] hover:scale-105 transition-all shadow-sm"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
              </a>

              {/* Primary Filled Pill Button */}
              <Link
                href="/book"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#942548] text-white text-xs font-sans uppercase tracking-[0.18em] font-medium shadow-md hover:bg-[#380a0e] hover:shadow-lg transition-all duration-300"
              >
                <span>Book Now</span>
                <IconArrowRight size={13} />
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2 sm:gap-2.5">
              <a
                href="https://wa.me/971527605106"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xs hover:scale-105 transition-transform"
                aria-label="WhatsApp"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
              </a>
              <Link
                href="/book"
                className="px-3.5 py-1.5 rounded-full bg-[#942548] text-white text-[11px] font-sans uppercase tracking-widest font-semibold shadow-xs hover:bg-[#731934] transition-all"
              >
                Book
              </Link>
              <button
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open Navigation Menu"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#942548]/10 text-[#942548] hover:bg-[#942548] hover:text-white transition-all text-xs font-sans uppercase tracking-wider font-semibold shadow-xs"
              >
                <span className="flex flex-col gap-1 w-3.5">
                  <span className="w-full h-[1.5px] bg-current rounded-full" />
                  <span className="w-2.5 h-[1.5px] bg-current rounded-full" />
                </span>
                <span>Menu</span>
              </button>
            </div>
          </div>
        </div>

        {/* ─── SERVICES MEGA-MENU: Hover turns dark pink (#942548) with white text ─── */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
              className="absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-[#C8A49F]/20"
            >
              <div className="max-w-[var(--max-w)] mx-auto px-6 sm:px-10 py-8">
                <div className="grid grid-cols-12 gap-8 items-center">
                  {/* Left: Category Navigation List (7 cols) */}
                  <div className="col-span-7 space-y-2">
                    <div className="flex items-center justify-between pb-3 border-b border-[#FBF1EE] mb-2">
                      <span className="text-[10px] uppercase tracking-[0.25em] text-[#C8A49F] font-sans font-semibold">
                        Salon Services
                      </span>
                      <Link
                        href="/services"
                        className="text-xs font-sans text-[#942548] font-semibold hover:underline flex items-center gap-1"
                      >
                        <span>View All Services</span>
                        <IconArrowRight size={13} className="text-[#942548]" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {serviceCategories.map((cat) => {
                        const isHovered = activeCategory.slug === cat.slug;
                        return (
                          <Link
                            key={cat.slug}
                            href={`/services/${cat.slug}`}
                            onMouseEnter={() => setActiveCategory(cat)}
                            className={`group p-3.5 rounded-[4px] border-0 transition-all duration-200 flex flex-col justify-between ${isHovered
                              ? "bg-[#942548] text-white shadow-lg shadow-[#942548]/20"
                              : "bg-[#FBF1EE]/60 text-[#2A0A0D] hover:bg-[#942548] hover:text-white"
                              }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className={`font-serif text-base font-semibold transition-colors ${isHovered ? "text-white" : "text-[#942548] group-hover:text-white"
                                }`}>
                                {cat.name}
                              </span>
                              <IconArrowRight
                                size={14}
                                className={`transition-all ${isHovered
                                  ? "text-white translate-x-0.5"
                                  : "text-[#C8A49F] group-hover:text-white group-hover:translate-x-0.5"
                                  }`}
                              />
                            </div>
                            <span className={`text-xs font-sans font-semibold mt-1 transition-colors ${isHovered ? "text-white/85" : "text-black group-hover:text-white/85"
                              }`}>
                              {cat.priceFrom}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: Live Category Card Preview */}
                  <div className="col-span-5">
                    <div className="relative aspect-[16/10] rounded-[4px] border-0 overflow-hidden shadow-xl bg-[#FBF1EE]">
                      <Image
                        src={activeCategory.image}
                        alt={activeCategory.name}
                        fill
                        sizes="450px"
                        className="object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ─── Modern Ultra-Luxury Mobile Drawer (Rendered outside <header> so fixed inset-0 covers full screen) ─── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-md lg:hidden flex justify-end"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full sm:max-w-[420px] h-[100dvh] bg-[#140306] text-[#FFF9F6] flex flex-col justify-between overflow-hidden shadow-2xl"
            >
              {/* Ambient Rose Light Blurs */}
              <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#942548]/35 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#942548]/25 blur-3xl" />

              {/* Top Header Bar */}
              <div className="relative z-10 shrink-0 flex items-center justify-between px-6 py-4.5 border-b border-white/10 bg-[#140306]">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center"
                  aria-label="Two Fold Home"
                >
                  <Image
                    src="/brand/svg/white/logo-horizontal_white.svg"
                    alt="Two Fold Beauty Salon"
                    width={140}
                    height={34}
                    unoptimized
                    className="h-7 w-auto"
                  />
                </Link>

                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/15 transition-all group"
                >
                  <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                </button>
              </div>

              {/* Scrollable Navigation Body */}
              <div className="relative z-10 flex-1 overflow-y-auto px-6 py-5 space-y-6 overscroll-contain">
                {/* Quick Services Scroller Pills */}
                <div className="space-y-2.5">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#E8A9BA] font-sans font-bold block">
                    FEATURED SPECIALTIES
                  </span>
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                    {[
                      { name: "Bridal Couture", href: "/services/makeup" },
                      { name: "Hollywood Waves", href: "/services/hair" },
                      { name: "Organic Henna", href: "/services/henna" },
                      { name: "Russian Gel Nails", href: "/services/manicure-pedicure" },
                      { name: "Hydra Facial", href: "/services/facial" },
                    ].map((pill) => (
                      <Link
                        key={pill.name}
                        href={pill.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="shrink-0 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#942548] text-white/90 hover:text-white text-xs font-sans font-medium transition-all border border-white/10"
                      >
                        {pill.name}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Staggered Navigation Links */}
                <nav className="space-y-1.5 pt-2 border-t border-white/10">
                  {[
                    { name: "Home", href: "/", num: "01", sub: "Atelier Sanctuary & Artistry" },
                    { name: "Services Catalog", href: "/services", num: "02", sub: "6 Luxury Mobile Treatment Categories" },
                    { name: "Curated Packages", href: "/packages", num: "03", sub: "Bridal, Party & Royal Suites" },
                    { name: "Experience & Reels", href: "/reels", num: "04", sub: "Live Transformations in Motion" },
                    { name: "Artistry Gallery", href: "/gallery", num: "05", sub: "Portfolio & Visual Anthology" },
                    { name: "About Our Atelier", href: "/about", num: "06", sub: "Heritage, Leadership & Dubai DET License" },
                    { name: "Beauty Journal", href: "/blog", num: "07", sub: "Bridal Blueprints & Care Guides" },
                    { name: "Contact & Concierge", href: "/contact", num: "08", sub: "Discreet Residences & Suites" },
                  ].map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`group flex items-center justify-between py-2.5 px-3 rounded-[4px] transition-all duration-200 ${isActive
                          ? "bg-[#942548]/40 border-l-2 border-[#E8A9BA]"
                          : "hover:bg-white/5"
                          }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="text-[10px] font-sans font-bold tracking-widest text-[#E8A9BA] w-5">
                            {link.num}
                          </span>
                          <div>
                            <span
                              className={`font-serif text-xl sm:text-2xl font-light tracking-tight block transition-colors ${isActive ? "text-[#E8A9BA] font-normal" : "text-white group-hover:text-[#E8A9BA]"
                                }`}
                            >
                              {link.name}
                            </span>
                            <span className="text-[11px] font-sans text-white/50 block group-hover:text-white/70 transition-colors">
                              {link.sub}
                            </span>
                          </div>
                        </div>
                        <IconArrowRight
                          size={14}
                          className={`transition-transform duration-200 ${isActive
                            ? "text-[#E8A9BA] translate-x-1"
                            : "text-white/30 group-hover:text-white group-hover:translate-x-1"
                            }`}
                        />
                      </Link>
                    );
                  })}
                </nav>

                {/* Verified License Badge */}
                <div className="p-3.5 rounded-[4px] bg-white/5 border border-white/10 flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#E8A9BA] shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-white block">
                      Dubai DET Licensed Atelier
                    </span>
                    <span className="text-[11px] text-white/60 font-sans block">
                      Trader License No. 1654268 · DE@AE Tier 1
                    </span>
                  </div>
                </div>
              </div>

              {/* Fixed Bottom Action Panel */}
              <div className="relative z-10 shrink-0 p-6 pt-4 border-t border-white/10 bg-[#140306] space-y-3 pb-8 sm:pb-6">
                <Link
                  href="/book"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3.5 px-6 rounded-full bg-[#942548] text-white text-xs font-sans uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 hover:bg-[#781b37] transition-all shadow-lg"
                >
                  <span>Reserve Appointment</span>
                  <IconArrowRight size={14} />
                </Link>

                <a
                  href="https://wa.me/971527605106?text=Hello%20Two%20Fold%20Beauty%2C%20I%20would%20like%20to%20inquire%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-6 rounded-full bg-[#25D366] text-white text-xs font-sans uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 hover:bg-[#20ba59] transition-all shadow-md"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                  <span>WhatsApp Concierge</span>
                </a>

                <div className="flex items-center justify-between text-[11px] text-white/50 pt-1 font-sans">
                  <a href="tel:+971527605106" className="hover:text-white transition-colors">
                    +971 52 760 5106
                  </a>
                  <span>Daily 8:00 AM – 10:00 PM</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
