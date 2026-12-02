"use client";

import { motion, AnimatePresence, type Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
}

export default function MenuOverlay({ isOpen, onClose, links }: MenuOverlayProps) {
  const containerVariants: Variants = {
    hidden: { opacity: 0, y: "-100%" },
    visible: {
      opacity: 1,
      y: "0%",
      transition: {
        duration: 0.6,
        ease: [0.76, 0, 0.24, 1] as const,
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
    exit: {
      opacity: 0,
      y: "-100%",
      transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] as const },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-40 bg-[#942548] text-[#FFF9F6] flex flex-col justify-between p-8 pt-24 overflow-y-auto lg:hidden"
        >
          {/* Top Brand Monogram Watermark */}
          <div className="absolute top-8 left-8 opacity-20 pointer-events-none">
            <Image
              src="/brand/logo-icon.svg"
              alt="Two Fold Monogram"
              width={64}
              height={64}
            />
          </div>

          {/* Staggered Navigation Links */}
          <nav className="flex flex-col gap-4 mt-8">
            <motion.div variants={itemVariants}>
              <Link
                href="/"
                onClick={onClose}
                className="font-serif text-4xl sm:text-5xl font-light hover:text-[#C8A49F] transition-colors"
              >
                Home
              </Link>
            </motion.div>

            {links.map((link) => (
              <motion.div key={link.href} variants={itemVariants}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="font-serif text-4xl sm:text-5xl font-light hover:text-[#C8A49F] transition-colors"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}

            <motion.div variants={itemVariants} className="pt-4">
              <Link
                href="/book"
                onClick={onClose}
                className="inline-block px-7 py-3 rounded-full bg-[#C8A49F] text-[#942548] font-sans text-xs uppercase tracking-[0.2em] font-semibold"
              >
                Book Appointment
              </Link>
            </motion.div>
          </nav>

          {/* Bottom Contact & Hours Information */}
          <motion.div
            variants={itemVariants}
            className="pt-12 border-t border-[#C8A49F]/20 flex flex-col gap-4 text-xs font-sans text-[#C8A49F]"
          >
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#FFF9F6]" />
              <a href="tel:+971527605106" className="hover:text-white transition-colors">
                +971 52 760 5106
              </a>
            </div>

            <div className="flex items-center gap-3">
              <MessageCircle className="w-4 h-4 text-[#FFF9F6]" />
              <a
                href="https://wa.me/971527605106?text=Hello%20Two%20Fold%20Beauty%2C%20I%20would%20like%20to%20inquire"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                WhatsApp Instant Booking
              </a>
            </div>

            <div className="pt-2 text-[11px] text-white/50 tracking-wider">
              7 Days a Week · 9:00 AM – 9:00 PM · Dubai, UAE
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
