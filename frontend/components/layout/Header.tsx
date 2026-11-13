"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import MenuOverlay from "./MenuOverlay";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const pathname = usePathname();

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 60) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Hide on scroll down, show on scroll up (after 150px)
      if (currentScrollY > 150) {
        if (currentScrollY > lastScrollY && !mobileMenuOpen) {
          setHidden(true);
        } else {
          setHidden(false);
        }
      } else {
        setHidden(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, mobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/services", label: "Services" },
    { href: "/packages", label: "Packages" },
    { href: "/gallery", label: "Gallery" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  // Header appearance state:
  // If not on home page, header is always solid blush background with burgundy text
  const isSolid = scrolled || !isHome;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${
          isSolid
            ? "bg-[#FBF1EE]/95 backdrop-blur-md shadow-[0_4px_24px_rgba(77,14,19,0.04)] py-3 border-b border-[#C8A49F]/20"
            : "bg-gradient-to-b from-black/50 via-black/20 to-transparent py-5 text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Left Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const active = pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs uppercase tracking-[0.2em] font-medium transition-colors relative py-1 group ${
                    isSolid
                      ? active
                        ? "text-[#4D0E13] font-semibold"
                        : "text-[#2A0A0D]/80 hover:text-[#4D0E13]"
                      : active
                      ? "text-white font-semibold"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-[#C8A49F] transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Center Brand Logo */}
          <Link href="/" className="flex items-center group">
            <div className="relative h-10 w-44 sm:h-12 sm:w-52 transition-transform duration-300 group-hover:scale-[1.02]">
              {isSolid ? (
                <Image
                  src="/brand/logo-horizontal.svg"
                  alt="Two Fold Beauty Salon Dubai"
                  fill
                  priority
                  className="object-contain"
                />
              ) : (
                <Image
                  src="/brand/logo-white.svg"
                  alt="Two Fold Beauty Salon Dubai"
                  fill
                  priority
                  className="object-contain"
                />
              )}
            </div>
          </Link>

          {/* Right Action / Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/book"
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 transform active:scale-95 ${
                isSolid
                  ? "bg-[#4D0E13] text-[#FFF9F6] hover:bg-[#64151C] shadow-sm"
                  : "bg-[#FFF9F6] text-[#4D0E13] hover:bg-[#FBF1EE] shadow-md"
              }`}
            >
              <span>Book Appointment</span>
            </Link>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className={`lg:hidden p-2 rounded-full transition-colors ${
                isSolid
                  ? "text-[#4D0E13] hover:bg-[#C8A49F]/20"
                  : "text-white hover:bg-white/20"
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Menu Overlay */}
      <MenuOverlay
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        links={navLinks}
      />
    </>
  );
}

