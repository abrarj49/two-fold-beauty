"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  Calendar,
  Heart,
} from "lucide-react";

interface CategoryPreview {
  name: string;
  slug: string;
  tagline: string;
  priceFrom: string;
  image: string;
}

const megaMenuCategories: CategoryPreview[] = [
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

export default function FloatingNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryPreview>(
    megaMenuCategories[0]
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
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
    { name: "Services", href: "/services", hasMega: true },
    { name: "Packages", href: "/packages" },
    { name: "Gallery", href: "/gallery" },
    { name: "Reels", href: "/reels" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* ─── Floating Pill Desktop Container ─── */}
      <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
        <div
          className="max-w-[1100px] mx-auto pointer-events-auto relative"
          onMouseLeave={() => setMegaOpen(false)}
        >
          <motion.nav
            layout
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
            className={`w-full transition-colors duration-500 rounded-full shadow-[0_12px_40px_rgba(42,10,13,0.08)] ${
              scrolled
                ? "bg-[#FFF9F6]/95 backdrop-blur-md text-[#2A0A0D]"
                : "bg-[#FFF9F6]/85 backdrop-blur-md text-[#2A0A0D]"
            }`}
          >
            {/* Pill Bar */}
            <div className="flex items-center justify-between px-5 sm:px-7 py-3">
              {/* Logo / Monogram */}
              <Link
                href="/"
                className="flex items-center gap-2.5 group"
                aria-label="Two Fold Beauty Salon Home"
              >
                <div className="w-8 h-8 rounded-full bg-[#942548] text-[#C8A49F] flex items-center justify-center font-serif text-sm font-semibold tracking-wider transition-transform duration-300 group-hover:scale-105 shadow-sm">
                  TF
                </div>
                <div className="hidden sm:block">
                  <span className="font-serif text-base tracking-wide text-[#942548] block leading-none">
                    Two Fold
                  </span>
                  <span className="text-[8px] uppercase tracking-[0.25em] text-[#C8A49F] font-sans font-semibold block mt-0.5">
                    Beauty Atelier
                  </span>
                </div>
              </Link>

              {/* Center Navigation Links */}
              <div className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-sans font-medium tracking-wide">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;

                  if (link.hasMega) {
                    return (
                      <div
                        key={link.name}
                        onMouseEnter={() => setMegaOpen(true)}
                        className="relative py-2"
                      >
                        <button
                          type="button"
                          onClick={() => setMegaOpen(!megaOpen)}
                          className={`flex items-center gap-1 transition-colors ${
                            megaOpen || isActive
                              ? "text-[#942548] font-semibold"
                              : "text-[#2A0A0D]/75 hover:text-[#942548]"
                          }`}
                        >
                          <span>{link.name}</span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-300 ${
                              megaOpen ? "rotate-180 text-[#942548]" : "text-[#C8A49F]"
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
                      className={`relative py-2 transition-colors ${
                        isActive
                          ? "text-[#942548] font-semibold"
                          : "text-[#2A0A0D]/75 hover:text-[#942548]"
                      }`}
                    >
                      {link.name}
                      {isActive && (
                        <motion.span
                          layoutId="navIndicator"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#942548] rounded-full"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>

              {/* Right CTA Actions */}
              <div className="flex items-center gap-3">
                {/* My Selection Basket Pill */}
                <Link
                  href="/book"
                  title="View Selected Treatments"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5E3DE] text-[#942548] text-[11px] font-sans font-medium hover:bg-[#ebd5cf] transition-colors"
                >
                  <Heart className="w-3.5 h-3.5 text-[#942548] fill-current/20" />
                  <span>Selection (0)</span>
                </Link>

                {/* Primary Solid Wine Pill Button (NO OUTLINE) */}
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#942548] text-[#FFF9F6] text-xs font-sans uppercase tracking-[0.18em] font-medium shadow-md hover:bg-[#64151C] transition-all duration-300"
                >
                  <span>Book Now</span>
                </Link>

                {/* Mobile Menu Toggle */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-label="Toggle Navigation Menu"
                  className="md:hidden p-2 rounded-full text-[#942548] hover:bg-[#F5E3DE] transition-colors"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </motion.nav>

          {/* ─── Floating Mega-Menu Panel (4px Corner Radius, NO BORDERS) ─── */}
          <AnimatePresence>
            {megaOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setMegaOpen(true)}
                className="mt-2.5 overflow-hidden border-none rounded-[4px] bg-[#FFF9F6] shadow-[0_24px_50px_rgba(42,10,13,0.14)] p-6 sm:p-8"
              >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    {/* Left: Category Navigation List (6 cols) */}
                    <div className="md:col-span-7 space-y-1.5">
                      <div className="flex items-center justify-between pb-3 border-b border-[#C8A49F]/15 mb-2">
                        <span className="text-[10px] uppercase tracking-[0.25em] text-[#C8A49F] font-sans font-semibold">
                          Curated Salon Disciplines
                        </span>
                        <Link
                          href="/services"
                          className="text-[11px] font-sans text-[#942548] font-medium hover:underline flex items-center gap-1"
                        >
                          <span>Explore All Treatments</span>
                          <ArrowRight className="w-3 h-3 text-[#C8A49F]" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {megaMenuCategories.map((cat) => {
                          const isHovered = activeCategory.slug === cat.slug;
                          return (
                            <Link
                              key={cat.slug}
                              href={`/services/${cat.slug}`}
                              onMouseEnter={() => setActiveCategory(cat)}
                              className={`p-3 rounded-[4px] transition-all flex flex-col justify-between ${
                                isHovered
                                  ? "bg-[#F5E3DE] text-[#942548]"
                                  : "bg-transparent text-black font-medium hover:bg-[#FBF1EE]"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-serif text-base font-normal">
                                  {cat.name}
                                </span>
                                {isHovered && (
                                  <ArrowRight className="w-3.5 h-3.5 text-[#942548]" />
                                )}
                              </div>
                              <span className="text-[10px] text-black font-medium font-sans mt-0.5">
                                {cat.priceFrom}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    {/* Right: Live Category Card Preview (5 cols, 4px Radius, NO BORDER) */}
                    <div className="md:col-span-5 hidden md:block">
                      <div className="relative aspect-[4/3] rounded-[4px] overflow-hidden shadow-lg bg-[#F5E3DE]">
                        <Image
                          src={activeCategory.image}
                          alt={activeCategory.name}
                          fill
                          sizes="350px"
                          className="object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#2A0A0D]/85 via-black/20 to-transparent" />

                        <div className="absolute bottom-4 left-4 right-4 text-white">
                          <span className="text-[9px] uppercase tracking-widest text-[#C8A49F] font-sans font-semibold block">
                            Atelier Feature
                          </span>
                          <h4 className="font-serif text-xl font-light text-[#FFF9F6]">
                            {activeCategory.name}
                          </h4>
                          <p className="text-[11px] text-white/80 font-sans line-clamp-1 mt-0.5">
                            {activeCategory.tagline}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
        </div>
      </header>

      {/* ─── Mobile Drawer Overlay ─── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#2A0A0D] text-[#FFF9F6] p-8 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#942548] text-[#C8A49F] flex items-center justify-center font-serif text-sm font-semibold">
                  TF
                </div>
                <span className="font-serif text-lg tracking-wide text-white">
                  Two Fold
                </span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-white/80 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="space-y-4 py-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-3xl block text-white/90 hover:text-[#C8A49F] transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="space-y-4 pt-4 border-t border-white/10">
              <Link
                href="/book"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center py-3.5 rounded-full bg-[#942548] text-white text-xs uppercase tracking-widest font-semibold"
              >
                Reserve Appointment
              </Link>
              <p className="text-center text-[10px] text-white/50 uppercase tracking-widest">
                Dubai Private Mobile Care
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
