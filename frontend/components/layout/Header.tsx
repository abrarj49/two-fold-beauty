"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import AnnouncementBar from "./AnnouncementBar";
import { IconChevronDown, IconArrowRight, IconWhatsApp } from "@/components/icons/SalonIcons";
import pagesData from "@/data/pages.json";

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

  // Scroll logic: Solid after 60px, hide on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 60);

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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        {/* ─── 0. Unified Top Announcement Strip (Guaranteed never hidden behind nav) ─── */}
        <AnnouncementBar />

        {/* ─── Main Navigation Bar ─── */}
        <div
          className={`w-full transition-all duration-300 ${
            scrolled
              ? "bg-[var(--surface)] text-[var(--ink)] shadow-[0_4px_20px_rgba(0,0,0,0.04)] py-3"
              : "bg-[var(--surface)]/95 backdrop-blur-md text-[var(--ink)] py-4"
          }`}
        >
          <div className="max-w-[var(--max-w)] mx-auto px-6 sm:px-10 flex items-center justify-between relative">
          {/* ─── LEFT: 5 Nav Links (Siella structure) ─── */}
          <nav className="hidden lg:flex items-center gap-1.5 text-xs font-sans tracking-wider uppercase font-medium">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    onMouseEnter={() => setMegaOpen(true)}
                    className="relative"
                  >
                    <button
                      type="button"
                      onClick={() => setMegaOpen(!megaOpen)}
                      className={`px-3 py-1.5 rounded-full transition-colors flex items-center gap-1 ${
                        megaOpen || isActive
                          ? "bg-[var(--bg-soft)] text-[var(--primary)] font-semibold"
                          : "text-[var(--ink)] hover:text-[var(--primary)]"
                      }`}
                    >
                      <span>{link.name}</span>
                      <IconChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          megaOpen ? "rotate-180 text-[var(--primary)]" : "text-[var(--accent)]"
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
                  className={`px-3 py-1.5 rounded-full transition-colors ${
                    isActive
                      ? "bg-[var(--bg-soft)] text-[var(--primary)] font-semibold"
                      : "text-[var(--ink)] hover:text-[var(--primary)]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* ─── CENTRE: Brand Logo (Siella centred logo on desktop, left on mobile) ─── */}
          <Link
            href="/"
            className="flex items-center gap-2 group lg:absolute lg:left-1/2 lg:-translate-x-1/2"
            aria-label="Two Fold Beauty Salon Home"
          >
            <div className="w-8 h-8 rounded-full bg-[var(--primary)] text-[var(--accent)] flex items-center justify-center font-serif text-sm font-semibold tracking-wider transition-transform duration-300 group-hover:scale-105 shadow-sm shrink-0">
              TF
            </div>
            <div>
              <span className="font-serif text-base sm:text-lg tracking-wider text-[var(--primary)] block leading-none font-normal">
                Two Fold
              </span>
              <span className="text-[8px] uppercase tracking-[0.25em] text-[var(--accent)] font-sans font-semibold block mt-0.5">
                Beauty Salon
              </span>
            </div>
          </Link>

          {/* ─── RIGHT: Book Pill + WhatsApp + Language Toggle (Desktop) ─── */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language Toggle (EN/AR scaffold) */}
            <span className="text-[11px] font-sans text-[var(--ink-soft)] uppercase tracking-wider">
              <strong className="text-[var(--primary)] font-semibold">EN</strong> / AR
            </span>

            {/* WhatsApp Icon Link */}
            <a
              href="https://wa.me/971505088827"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Book on WhatsApp"
              className="w-8 h-8 rounded-full bg-[var(--bg-soft)] text-[var(--primary)] flex items-center justify-center hover:bg-[var(--accent)] hover:text-white transition-colors"
            >
              <IconWhatsApp size={16} />
            </a>

            {/* Primary Filled Pill Button (NO OUTLINE) */}
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[var(--primary)] text-white text-xs font-sans uppercase tracking-[0.2em] font-medium shadow-sm hover:opacity-90 transition-all duration-300"
            >
              <span>Book</span>
              <IconArrowRight size={14} />
            </Link>
          </div>

          {/* ─── MOBILE: "Menu" Text Button (Makeupy reference) ─── */}
          <div className="flex lg:hidden items-center gap-3 ml-auto">
            <Link
              href="/book"
              className="px-4 py-1.5 rounded-full bg-[var(--primary)] text-white text-xs font-sans uppercase tracking-widest font-medium"
            >
              Book
            </Link>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="px-3 py-1.5 text-xs font-sans uppercase tracking-widest text-[var(--primary)] font-semibold hover:bg-[var(--bg-soft)] rounded-full transition-colors"
            >
              Menu
            </button>
          </div>
        </div>
        </div>

        {/* ─── SERVICES MEGA-MENU DROPDOWN (4px Radius, NO BORDERS) ─── */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
              className="absolute top-full left-0 right-0 bg-[var(--surface)] shadow-[0_24px_50px_rgba(0,0,0,0.08)] border-0"
            >
              <div className="max-w-[var(--max-w)] mx-auto px-6 sm:px-10 py-8">
                <div className="grid grid-cols-12 gap-8 items-center">
                  {/* Left: Category Navigation List (7 cols) */}
                  <div className="col-span-7 space-y-2">
                    <div className="flex items-center justify-between pb-3 border-b border-[var(--bg-soft)] mb-2">
                      <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--accent)] font-sans font-semibold">
                        Salon Services
                      </span>
                      <Link
                        href="/services"
                        className="text-xs font-sans text-[var(--primary)] font-medium hover:underline flex items-center gap-1"
                      >
                        <span>View All Services</span>
                        <ArrowRight className="w-3 h-3 text-[var(--accent)]" />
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
                            className={`p-3 rounded-[4px] border-0 transition-all flex flex-col justify-between ${
                              isHovered
                                ? "bg-[var(--bg-soft)] text-[var(--primary)]"
                                : "bg-transparent text-[var(--ink)] hover:bg-[var(--bg)]"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-serif text-base font-normal">
                                {cat.name}
                              </span>
                              {isHovered && (
                                <IconArrowRight size={14} className="text-[var(--primary)]" />
                              )}
                            </div>
                            <span className="text-[11px] text-[var(--ink-soft)] font-sans mt-0.5">
                              {cat.priceFrom}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: Live Category Card Preview (5 cols, 4px Radius, NO BORDER) */}
                  <div className="col-span-5">
                    <div className="relative aspect-[16/10] rounded-[4px] overflow-hidden shadow-sm bg-[var(--bg-soft)] border-0">
                      <Image
                        src={activeCategory.image}
                        alt={activeCategory.name}
                        fill
                        sizes="450px"
                        className="object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/80 via-black/20 to-transparent" />

                      <div className="absolute bottom-5 left-5 right-5 text-white">
                        <span className="text-[9px] uppercase tracking-widest text-[var(--accent-2)] font-sans font-semibold block">
                          Featured Treatment
                        </span>
                        <h4 className="font-serif text-xl font-light text-white">
                          {activeCategory.name}
                        </h4>
                        <p className="text-xs text-white/80 font-sans line-clamp-1 mt-0.5">
                          {activeCategory.tagline}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ─── MOBILE FULL-SCREEN MENU OVERLAY (Makeupy reference) ─── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[9999] bg-[var(--primary)] text-[var(--primary-ink)] p-8 flex flex-col justify-between overflow-y-auto"
          >
            {/* Background Editorial Texture Photo */}
            <div className="absolute inset-0 pointer-events-none opacity-15 overflow-hidden">
              <Image
                src="/media/salon_ambiance_interior_shot.webp"
                alt="Two Fold Beauty Salon"
                fill
                className="object-cover"
              />
            </div>

            {/* Top Bar with Logo & Close */}
            <div className="relative z-10 flex items-center justify-between border-b border-[var(--primary-ink)]/15 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[var(--primary-ink)] text-[var(--primary)] flex items-center justify-center font-serif text-sm font-semibold">
                  TF
                </div>
                <span className="font-serif text-lg tracking-wide text-[var(--primary-ink)]">
                  Two Fold
                </span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-[var(--primary-ink)]/80 hover:text-[var(--primary-ink)]"
                aria-label="Close Menu"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Staggered Serif Links */}
            <nav className="relative z-10 space-y-4 py-8">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * idx, duration: 0.35 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif text-3xl sm:text-4xl block text-[var(--primary-ink)]/90 hover:text-[var(--accent-2)] transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Bottom Actions & Socials */}
            <div className="relative z-10 space-y-4 pt-4 border-t border-[var(--primary-ink)]/15">
              <Link
                href="/book"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center py-3.5 rounded-full bg-[var(--primary-ink)] text-[var(--primary)] text-xs uppercase tracking-widest font-semibold"
              >
                Book Appointment
              </Link>
              <div className="flex items-center justify-between text-[11px] text-[var(--primary-ink)]/60 font-sans">
                <span>Dubai Mobile Luxury Salon</span>
                <a
                  href="https://wa.me/971501234567"
                  className="hover:text-[var(--primary-ink)] underline"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
