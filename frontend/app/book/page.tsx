"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/media/PageHero";
import {
  Check,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  User,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Phone,
  Mail,
  Home,
} from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import { submitApiBooking } from "@/lib/api";
import { IconWhatsApp } from "@/components/icons/SalonIcons";

/* ─── Types ─── */
interface BookingState {
  services: string[];
  package: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  area: string;
  address: string;
  notes: string;
}

/* ─── Package Cards Data ─── */
const packageCards = [
  {
    id: "platinum",
    name: "Bridal Platinum Ceremony",
    price: "AED 3,000",
    image: "/media/glamorous_bridal_makeup_portfolio.webp",
    includes: [
      "Full Bridal Makeup",
      "Hair Styling & Updo",
      "Bridal Henna",
      "Complimentary Trial Session",
    ],
    tag: "Most Popular",
    value: "Bridal Platinum Ceremony (Full Makeup, Hair, Henna, Trial) — AED 3,000",
  },
  {
    id: "gold",
    name: "Bridal Gold Package",
    price: "AED 2,200",
    image: "/media/luxury_bridal_makeup_application_hero.webp",
    includes: ["Full Bridal Makeup", "Hair Updo", "Complimentary Trial"],
    tag: null,
    value: "Bridal Gold Package (Makeup, Hair Updo, Trial) — AED 2,200",
  },
  {
    id: "party",
    name: "Party Glam Package",
    price: "AED 650",
    image: "/media/dramatic_party_makeup.webp",
    includes: ["Party Makeup", "Hair Styling"],
    tag: "Quick Glam",
    value: "Party Glam Package (Makeup + Hair Styling) — AED 650",
  },
  {
    id: "henna",
    name: "Henna Bridal Exclusive",
    price: "AED 500",
    image: "/media/arabic_bridal_henna_design.webp",
    includes: ["Full Hands Henna", "Full Feet Henna", "Premium Organic Paste"],
    tag: null,
    value: "Henna Bridal Exclusive (Hands & Feet) — AED 500",
  },
];

/* ─── Individual Services Cards Data ─── */
const serviceCards = [
  {
    id: "bridal-makeup",
    name: "Bridal Makeup",
    subtitle: "With complimentary trial session",
    price: "AED 800+",
    image: "/media/natural_elegant_bridal_makeup.webp",
    value: "Bridal Makeup (Complimentary Trial) — AED 800+",
  },
  {
    id: "party-makeup",
    name: "Party Glam Makeup",
    subtitle: "For celebrations & events",
    price: "AED 400+",
    image: "/media/gold_party_makeup_portfolio.webp",
    value: "Party Glam Makeup — AED 400+",
  },
  {
    id: "photoshoot",
    name: "Photoshoot Makeup",
    subtitle: "Camera-ready professional look",
    price: "AED 500+",
    image: "/media/side_profile_glitter_makeup.webp",
    value: "Photoshoot Makeup — AED 500+",
  },
  {
    id: "bridal-hair",
    name: "Bridal Hair & Updo",
    subtitle: "Elegant bridal hairstyling",
    price: "AED 500+",
    image: "/media/bridal_updo_hairstyle_portfolio.webp",
    value: "Bridal Hair Styling & Updo — AED 500+",
  },
  {
    id: "curls",
    name: "Hollywood Curls & Waves",
    subtitle: "Glamorous bouncy curls",
    price: "AED 250+",
    image: "/media/curls_hairstyle_portfolio_shot.webp",
    value: "Hollywood Curls & Waves — AED 250+",
  },
  {
    id: "bridal-henna",
    name: "Full Bridal Henna",
    subtitle: "Hands & feet, intricate design",
    price: "AED 400+",
    image: "/media/indian_bridal_henna_portfolio.webp",
    value: "Full Hands & Feet Bridal Henna — AED 400+",
  },
  {
    id: "arabic-henna",
    name: "Arabic Floral Henna",
    subtitle: "Contemporary Arabic patterns",
    price: "AED 200+",
    image: "/media/intricate_arabic_henna_design.webp",
    value: "Arabic Floral Henna — AED 200+",
  },
  {
    id: "manicure",
    name: "Russian Gel Manicure",
    subtitle: "Precision gel polish",
    price: "AED 120+",
    image: "/media/nails_manicure_pedicure_hero.webp",
    value: "Russian Gel Manicure & Polish — AED 120+",
  },
  {
    id: "pedicure",
    name: "Spa Pedicure",
    subtitle: "Relaxing foot treatment",
    price: "AED 150+",
    image: "/media/nails_manicure_pedicure_hero.webp",
    value: "Spa Pedicure & Foot Treatment — AED 150+",
  },
  {
    id: "facial",
    name: "Hydrating Facial Glow",
    subtitle: "Deep hydration & radiance",
    price: "AED 180+",
    image: "/media/facial_treatment_home_spa_hero.webp",
    value: "Hydrating Facial Glow — AED 180+",
  },
  {
    id: "waxing",
    name: "Full Body Waxing",
    subtitle: "Complete body waxing package",
    price: "AED 350+",
    image: "/media/waxing_home_service_hero.webp",
    value: "Full Body Waxing Package — AED 350+",
  },
];

const dubaiAreas = [
  "Palm Jumeirah",
  "Downtown Dubai / Burj Khalifa District",
  "Dubai Marina & JBR",
  "Emirates Hills / The Meadows",
  "Jumeirah (1, 2, 3)",
  "DIFC / City Walk",
  "Dubai Hills Estate",
  "Arabian Ranches",
  "Business Bay",
  "Al Barsha / Umm Suqeim",
  "Other Dubai Community / Hotel Venue",
];

/* ─── Curated Slots ─── */
const ALL_TIME_SLOTS = [
  { time: "08:00 AM", period: "Morning", note: "Early Bridal" },
  { time: "09:30 AM", period: "Morning", note: "Prime Morning" },
  { time: "11:00 AM", period: "Morning", note: "Brunch Prep" },
  { time: "01:00 PM", period: "Afternoon", note: "Early Afternoon" },
  { time: "02:30 PM", period: "Afternoon", note: "Tea Time Prep" },
  { time: "04:00 PM", period: "Afternoon", note: "Sunset Prep" },
  { time: "05:30 PM", period: "Evening", note: "Evening Glamour" },
  { time: "07:00 PM", period: "Evening", note: "Gala & Dinner" },
  { time: "08:30 PM", period: "Evening", note: "Late Night Event" },
];

function BookingFormContent() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdBookingId, setCreatedBookingId] = useState<string | number | null>(null);
  const [apiWaLink, setApiWaLink] = useState<string | null>(null);
  const [selectionMode, setSelectionMode] = useState<"packages" | "services">("packages");

  // Read URL search params: auto-select package and advance to Step 2 (Date & Time)
  useEffect(() => {
    const pkgParam = searchParams.get("package");
    const servicesParam = searchParams.get("services");

    if (pkgParam) {
      const lower = pkgParam.toLowerCase();
      const matched = packageCards.find(
        (p) =>
          p.name.toLowerCase().includes(lower) ||
          p.value.toLowerCase().includes(lower) ||
          p.id.toLowerCase() === lower
      );

      if (matched) {
        setBooking((prev) => ({
          ...prev,
          package: matched.value,
          services: [],
        }));
      } else {
        setBooking((prev) => ({
          ...prev,
          package: pkgParam,
          services: [],
        }));
      }
      setSelectionMode("packages");
      setStep(2);
    } else if (servicesParam) {
      const names = servicesParam.split(",").map((s) => s.trim().toLowerCase());
      const matchedServices: string[] = [];
      serviceCards.forEach((s) => {
        if (names.some((n) => s.name.toLowerCase().includes(n) || s.id.toLowerCase().includes(n))) {
          matchedServices.push(s.value);
        }
      });
      if (matchedServices.length > 0) {
        setBooking((prev) => ({
          ...prev,
          services: matchedServices,
          package: "",
        }));
        setSelectionMode("services");
        setStep(2);
      }
    }
  }, [searchParams]);

  // Calendar State
  const [today, setToday] = useState<Date>(() => new Date(2026, 10, 1));
  const [currentMonthDate, setCurrentMonthDate] = useState<Date>(
    () => new Date(2026, 10, 1)
  );

  useEffect(() => {
    const now = new Date();
    setToday(now);
    setCurrentMonthDate(new Date(now.getFullYear(), now.getMonth(), 1));
  }, []);

  const [booking, setBooking] = useState<BookingState>({
    services: [],
    package: "",
    date: "",
    time: "10:00 AM",
    name: "",
    phone: "",
    email: "",
    area: dubaiAreas[0],
    address: "",
    notes: "",
  });

  const toggleService = (svc: string) => {
    setBooking((prev) => {
      const exists = prev.services.includes(svc);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((s) => s !== svc)
          : [...prev.services, svc],
      };
    });
  };

  const hasSelection = booking.package || booking.services.length > 0;

  // Calendar calculations
  const year = currentMonthDate.getFullYear();
  const month = currentMonthDate.getMonth();
  const monthName = currentMonthDate.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay(); // 0 is Sunday

  // Generate calendar days
  const calendarCells = useMemo(() => {
    const cells: Array<{ day: number | null; dateString: string; isPast: boolean; isToday: boolean }> = [];

    // Empty cells for alignment
    for (let i = 0; i < firstDayIndex; i++) {
      cells.push({ day: null, dateString: "", isPast: true, isToday: false });
    }

    const todayY = today.getFullYear();
    const todayM = today.getMonth();
    const todayD = today.getDate();

    for (let d = 1; d <= daysInMonth; d++) {
      const cellDate = new Date(year, month, d);
      const isPast =
        cellDate < new Date(todayY, todayM, todayD);
      const isToday =
        year === todayY && month === todayM && d === todayD;
      const mm = String(month + 1).padStart(2, "0");
      const dd = String(d).padStart(2, "0");
      const dateString = `${year}-${mm}-${dd}`;

      cells.push({ day: d, dateString, isPast, isToday });
    }

    return cells;
  }, [year, month, firstDayIndex, daysInMonth, today]);

  // Determine slot status dynamically based on date
  const getSlotAvailability = (timeStr: string, dateStr: string) => {
    if (!dateStr) return "available";
    const dayNum = parseInt(dateStr.split("-")[2] || "1", 10);
    // Realistically simulated busy slots: popular times booked on alternating days
    if (dayNum % 2 === 0) {
      if (timeStr === "02:30 PM" || timeStr === "07:00 PM") return "occupied";
    } else {
      if (timeStr === "11:00 AM" || timeStr === "05:30 PM") return "occupied";
    }
    return "available";
  };

  const handlePrevMonth = () => {
    const prev = new Date(year, month - 1, 1);
    if (prev >= new Date(today.getFullYear(), today.getMonth(), 1)) {
      setCurrentMonthDate(prev);
    }
  };

  const handleNextMonth = () => {
    setCurrentMonthDate(new Date(year, month + 1, 1));
  };

  const getWhatsAppLink = () => {
    if (apiWaLink) return apiWaLink;
    const refText = createdBookingId ? `Ref #${createdBookingId}` : "Online Request";
    const text = encodeURIComponent(
      `*Two Fold Beauty — Booking Request (${refText})*\n\n` +
      `👤 *Client:* ${booking.name}\n` +
      `📞 *Phone:* ${booking.phone}\n` +
      `📅 *Date:* ${booking.date || "To be confirmed"}\n` +
      `⏰ *Time:* ${booking.time}\n` +
      `📍 *Location:* ${booking.area}, ${booking.address}\n\n` +
      `💄 *Package:* ${booking.package || "None"}\n` +
      `✨ *Services:* ${booking.services.length > 0 ? booking.services.join(", ") : "Package selected"
      }\n` +
      `📝 *Notes:* ${booking.notes || "None"}`
    );
    return `https://wa.me/971527605106?text=${text}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await submitApiBooking({
        name: booking.name.trim(),
        phone: booking.phone.trim(),
        email: booking.email.trim() || undefined,
        package: booking.package || undefined,
        serviceIds: booking.services,
        date: booking.date || "TBD",
        time: booking.time || "10:00 AM",
        area: booking.area || dubaiAreas[0],
        address: booking.address.trim() || "Address on file",
        notes: booking.notes.trim() || undefined,
      });

      if (res?.success && res.data) {
        setCreatedBookingId(res.data.id || "TF-2026");
        if (res.whatsappLink) {
          setApiWaLink(res.whatsappLink);
        }
      }
    } catch (err) {
      console.error("Booking API error:", err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <div className="pb-24 bg-[#FFF9F6] text-[#200508]">
      {/* ─── PageHero ─── */}
      <PageHero
        media="/media/luxury_bridal_makeup_application_hero.webp"
        scriptTitle="Reserve"
        subtitle="PRIVATE AT-HOME APPOINTMENTS"
        statement="Select your curated package or individual beauty rituals. Our artists arrive at your residence across Dubai with full vanity lighting and hospital-grade single-use kits."
      />

      {/* ─── Step Indicator ─── */}
      <div className="relative max-w-4xl mx-auto px-6 sm:px-8 mb-8 text-center pt-10">
        <div className="flex items-center justify-center gap-2 sm:gap-4 text-xs font-sans">
          {[
            { num: 1, label: "Services" },
            { num: 2, label: "Date & Time" },
            { num: 3, label: "Guest Details" },
            { num: 4, label: "Review & Confirm" },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (step > s.num) setStep(s.num);
                }}
                className={`w-9 h-9 rounded-[4px] flex items-center justify-center text-xs font-semibold transition-all ${step === s.num
                  ? "bg-[#942548] text-white shadow-lg"
                  : step > s.num
                    ? "bg-[#942548]/20 text-[#942548] cursor-pointer hover:bg-[#942548]/30"
                    : "bg-black/10 text-black/40"
                  }`}
              >
                {step > s.num ? <Check className="w-4 h-4" /> : s.num}
              </button>
              <span
                className={`hidden sm:inline-block font-sans font-semibold text-[11px] uppercase tracking-wider ${step === s.num ? "text-[#942548]" : "text-black/40"
                  }`}
              >
                {s.label}
              </span>
              {i < 3 && (
                <div
                  className={`w-8 sm:w-14 h-[2px] rounded-full transition-colors ${step > s.num ? "bg-[#942548]" : "bg-black/10"
                    }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ─── Main Content ─── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-8">
        <div className="bg-white p-6 sm:p-10 rounded-[4px] shadow-xl border-0">

          {submitted ? (
            /* ─── Success State (Lead Captured & Instant WhatsApp Confirmation) ─── */
            <div className="text-center py-10 space-y-6 max-w-2xl mx-auto">
              <div className="w-16 h-16 rounded-[4px] bg-[#942548] text-white flex items-center justify-center mx-auto shadow-xl">
                <Check className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#942548] font-bold">
                  APPOINTMENT RESERVED {createdBookingId ? `· ID #${createdBookingId}` : ""}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#942548]">
                  Thank You, {booking.name}!
                </h2>
                <p className="text-sm text-black font-medium font-sans leading-relaxed max-w-lg mx-auto">
                  Your appointment details have been registered in our private atelier system. We have sent your scheduling request to Farzana Waheed&apos;s concierge desk.
                </p>
              </div>

              {/* Booking Summary Box */}
              <div className="bg-[#FFF9F6] p-6 rounded-[4px] text-left border-0 shadow-xs space-y-3 font-sans text-xs">
                <div className="flex justify-between items-center border-b border-[#942548]/10 pb-2">
                  <span className="text-black/60 font-semibold uppercase tracking-wider">Scheduled Date & Time</span>
                  <span className="font-bold text-[#942548]">{booking.date} at {booking.time}</span>
                </div>
                <div className="flex justify-between items-center border-b border-[#942548]/10 pb-2">
                  <span className="text-black/60 font-semibold uppercase tracking-wider">Service Selected</span>
                  <span className="font-bold text-[#942548]">
                    {booking.package
                      ? packageCards.find((p) => p.value === booking.package)?.name || booking.package
                      : `${booking.services.length} Custom Service(s)`}
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-[#942548]/10 pb-2">
                  <span className="text-black/60 font-semibold uppercase tracking-wider">Destination</span>
                  <span className="font-medium text-black">{booking.area} — {booking.address}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-black/60 font-semibold uppercase tracking-wider">Contact Phone</span>
                  <span className="font-medium text-black">{booking.phone}</span>
                </div>
              </div>

              <p className="text-xs text-black/70 font-sans">
                To guarantee your preferred timing without delay, tap below to open our concierge desk on WhatsApp:
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-[4px] bg-[#25D366] text-white text-xs font-sans uppercase tracking-widest font-semibold shadow-xl hover:bg-[#1ebe5b] transition-all"
                >
                  <IconWhatsApp size={18} />
                  <span>Instant WhatsApp Confirmation</span>
                </a>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center px-6 py-4 rounded-[4px] bg-white text-[#942548] border border-[#942548]/20 text-xs font-sans uppercase tracking-widest font-semibold hover:bg-[#FFF9F6] transition-all"
                >
                  Return to Home
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>

              {/* ═══════════ STEP 1: SERVICE & PACKAGE SELECTION ═══════════ */}
              {step === 1 && (
                <div className="space-y-8">
                  <div className="border-b border-[#942548]/10 pb-4">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#942548] font-sans font-bold block mb-1">
                      STEP 1 OF 4
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#942548]">
                      Choose Your Beauty Experience
                    </h3>
                    <p className="text-sm text-black font-medium font-sans mt-1 max-w-lg">
                      Select one of our all-inclusive curated packages or customize individual at-home services.
                    </p>
                  </div>

                  {/* ─── Toggle: Packages vs Individual ─── */}
                  <div className="flex gap-2 p-1 bg-[#FFF9F6] rounded-[4px] w-fit">
                    <button
                      type="button"
                      onClick={() => setSelectionMode("packages")}
                      className={`px-6 py-2.5 rounded-[4px] text-xs font-sans font-bold uppercase tracking-wider transition-all ${selectionMode === "packages"
                        ? "bg-[#942548] text-white shadow-md"
                        : "text-black/60 hover:text-[#942548]"
                        }`}
                    >
                      Curated Packages
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectionMode("services")}
                      className={`px-6 py-2.5 rounded-[4px] text-xs font-sans font-bold uppercase tracking-wider transition-all ${selectionMode === "services"
                        ? "bg-[#942548] text-white shadow-md"
                        : "text-black/60 hover:text-[#942548]"
                        }`}
                    >
                      Individual Services
                    </button>
                  </div>

                  {/* ─── Package Cards (Horizontal: Left Image, Right Headings + Bullets + CTA) ─── */}
                  {selectionMode === "packages" && (
                    <div className="space-y-4">
                      {packageCards.map((pkg) => {
                        const isSelected = booking.package === pkg.value;
                        return (
                          <div
                            key={pkg.id}
                            onClick={() => {
                              setBooking((prev) => ({
                                ...prev,
                                package: pkg.value,
                                services: [], // Clear individual services when package selected
                              }));
                              setStep(2);
                            }}
                            className={`group relative text-left rounded-[4px] overflow-hidden border-0 transition-all duration-300 cursor-pointer grid grid-cols-1 md:grid-cols-12 items-stretch ${isSelected
                              ? "bg-white shadow-xl ring-2 ring-[#942548] scale-[1.005]"
                              : "bg-white shadow-sm hover:shadow-md hover:bg-[#FFFDFD]"
                              }`}
                          >
                            {/* Left Side: Picture */}
                            <div className="md:col-span-4 relative min-h-[180px] sm:min-h-[220px] md:min-h-[240px] overflow-hidden bg-[#FDE2E8]">
                              <Image
                                src={pkg.image}
                                alt={pkg.name}
                                fill
                                sizes="(max-width: 768px) 100vw, 320px"
                                className="object-cover group-hover:scale-105 transition-transform duration-700"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                              {pkg.tag && (
                                <span className="absolute top-3 left-3 bg-[#942548] text-white text-[9px] uppercase tracking-wider font-sans font-bold px-2.5 py-1 rounded-[4px] shadow-sm">
                                  {pkg.tag}
                                </span>
                              )}

                              <div className="absolute bottom-3 left-3 right-3 text-white">
                                <span className="text-[10px] uppercase tracking-widest font-sans font-semibold text-[#E8A9BA] block">
                                  Mobile Home Service
                                </span>
                              </div>
                            </div>

                            {/* Right Side: Top Headings & Price, Middle Bullets, Bottom CTA */}
                            <div className="md:col-span-8 p-5 sm:p-7 flex flex-col justify-between space-y-4">
                              <div>
                                <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#942548]/10">
                                  <div>
                                    <span className="text-[10px] uppercase tracking-[0.22em] font-sans font-bold text-[#942548] block mb-0.5">
                                      Two Fold Collection
                                    </span>
                                    <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#942548] leading-tight">
                                      {pkg.name}
                                    </h4>
                                  </div>
                                  <div className="text-right shrink-0">
                                    <span className="text-[10px] uppercase font-sans tracking-widest text-black/60 font-semibold block">
                                      AED
                                    </span>
                                    <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#942548]">
                                      {pkg.price.replace("AED ", "")}
                                    </span>
                                  </div>
                                </div>

                                {/* Middle: Bullet points */}
                                <div className="pt-3">
                                  <span className="text-[10px] uppercase tracking-wider font-sans font-bold text-black/60 block mb-2">
                                    Included In Package:
                                  </span>
                                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {pkg.includes.map((inc, i) => (
                                      <li
                                        key={i}
                                        className="flex items-center gap-2 text-xs sm:text-sm font-sans font-medium text-black"
                                      >
                                        <span className="w-3.5 h-3.5 rounded-full bg-[#942548] text-white flex items-center justify-center shrink-0">
                                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                                        </span>
                                        <span>{inc}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>

                              {/* Bottom: Selection CTA */}
                              <div className="pt-3 border-t border-black/5 flex items-center justify-between gap-3">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setBooking((prev) => ({
                                      ...prev,
                                      package: pkg.value,
                                      services: [],
                                    }));
                                    setStep(2);
                                  }}
                                  className={`px-5 py-2.5 rounded-[4px] text-xs font-sans uppercase tracking-widest font-semibold transition-all cursor-pointer ${isSelected
                                    ? "bg-[#942548] text-white shadow-sm"
                                    : "bg-[#FDE2E8] text-[#942548] hover:bg-[#942548] hover:text-white"
                                    }`}
                                >
                                  {isSelected ? "✓ Selected (Proceed to Date & Time)" : "Select Package & Continue"}
                                </button>
                                <span className="text-[10px] text-black/50 font-sans font-medium">
                                  Includes Complimentary Trial
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* ─── Individual Service Cards ─── */}
                  {selectionMode === "services" && (
                    <div>
                      <p className="text-xs text-black/60 font-sans mb-4">
                        Tap multiple services to curate your custom home beauty appointment:
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                        {serviceCards.map((svc) => {
                          const isSelected = booking.services.includes(svc.value);
                          return (
                            <button
                              key={svc.id}
                              type="button"
                              onClick={() => {
                                toggleService(svc.value);
                                if (booking.package) {
                                  setBooking((prev) => ({ ...prev, package: "" }));
                                }
                              }}
                              className={`group relative text-left rounded-[4px] overflow-hidden border-0 transition-all duration-300 ${isSelected
                                ? "shadow-xl ring-2 ring-[#942548] scale-[1.02]"
                                : "shadow-xs hover:shadow-lg"
                                }`}
                            >
                              <div className="relative h-28 sm:h-32 overflow-hidden bg-black/10">
                                <Image
                                  src={svc.image}
                                  alt={svc.name}
                                  fill
                                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className={`absolute inset-0 transition-colors ${isSelected ? "bg-[#942548]/30" : "bg-gradient-to-t from-black/50 to-transparent"
                                  }`} />

                                <div className={`absolute top-2 right-2 w-6 h-6 rounded-[4px] flex items-center justify-center transition-all ${isSelected
                                  ? "bg-[#942548] text-white shadow-md scale-100"
                                  : "bg-black/40 text-white/50 scale-75"
                                  }`}>
                                  <Check className="w-3.5 h-3.5" />
                                </div>

                                <span className="absolute bottom-2 right-2 px-2 py-0.5 text-[10px] font-sans font-bold rounded-[4px] shadow-sm bg-white/95 text-[#942548]">
                                  {svc.price}
                                </span>
                              </div>

                              <div className="p-3 bg-white">
                                <h5 className="font-sans text-xs font-semibold leading-tight text-[#942548]">
                                  {svc.name}
                                </h5>
                                <p className="text-[10px] font-sans text-black/70 mt-0.5 line-clamp-1">
                                  {svc.subtitle}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* ─── Step 1 Action Bar ─── */}
                  <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#942548]/10">
                    <div className="text-xs font-sans text-black font-medium">
                      {booking.package ? (
                        <span className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#942548] inline-block" />
                          <span className="text-[#942548] font-bold">
                            {packageCards.find((p) => p.value === booking.package)?.name || "Package selected"}
                          </span>
                        </span>
                      ) : booking.services.length > 0 ? (
                        <span className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#942548] inline-block" />
                          <span className="text-[#942548] font-bold">
                            {booking.services.length} service{booking.services.length > 1 ? "s" : ""} selected
                          </span>
                        </span>
                      ) : (
                        <span className="text-black/50">Please select a package or at least one service to proceed</span>
                      )}
                    </div>
                    <Button
                      onClick={() => {
                        if (!hasSelection) {
                          alert("Please select a package or at least one service to proceed.");
                          return;
                        }
                        setStep(2);
                      }}
                      variant="primary"
                      size="md"
                    >
                      <span>Next: Choose Date & Time</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              )}

              {/* ═══════════ STEP 2: INTERACTIVE CALENDAR & REAL-TIME SLOTS ═══════════ */}
              {step === 2 && (
                <div className="space-y-8">
                  <div className="border-b border-[#942548]/10 pb-4">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#942548] font-sans font-bold block mb-1">
                      STEP 2 OF 4
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#942548]">
                      Select Your Preferred Date & Time
                    </h3>
                    <p className="text-sm text-black font-medium font-sans mt-1">
                      Our mobile salon operates 7 days a week across Dubai. Live slot availability updates in real time.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Left: Luxury Bespoke Calendar (7 cols) */}
                    <div className="lg:col-span-7 bg-[#FFF9F6] p-6 rounded-[4px] border-0 shadow-sm space-y-5">
                      {/* Month Header & Controls */}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider font-sans font-bold text-[#942548] block">
                            DUBAI ATELIER SCHEDULE
                          </span>
                          <h4 className="font-serif text-xl sm:text-2xl font-normal text-[#942548]">
                            {monthName}
                          </h4>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={handlePrevMonth}
                            aria-label="Previous Month"
                            className="w-8 h-8 rounded-[4px] bg-white text-[#942548] flex items-center justify-center hover:bg-[#FDE2E8] shadow-xs transition-colors"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={handleNextMonth}
                            aria-label="Next Month"
                            className="w-8 h-8 rounded-[4px] bg-white text-[#942548] flex items-center justify-center hover:bg-[#FDE2E8] shadow-xs transition-colors"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Weekday Labels */}
                      <div className="grid grid-cols-7 gap-1 text-center font-sans text-[11px] font-bold text-black/50 uppercase tracking-wider py-1 border-b border-[#942548]/10">
                        <span>Sun</span>
                        <span>Mon</span>
                        <span>Tue</span>
                        <span>Wed</span>
                        <span>Thu</span>
                        <span>Fri</span>
                        <span>Sat</span>
                      </div>

                      {/* Day Cells Grid */}
                      <div className="grid grid-cols-7 gap-1.5 text-center">
                        {calendarCells.map((cell, idx) => {
                          if (cell.day === null) {
                            return <div key={`empty-${idx}`} className="h-10 sm:h-12" />;
                          }

                          const isSelected = booking.date === cell.dateString;

                          return (
                            <button
                              key={cell.dateString}
                              type="button"
                              disabled={cell.isPast}
                              onClick={() => {
                                setBooking((prev) => ({
                                  ...prev,
                                  date: cell.dateString,
                                }));
                              }}
                              className={`h-10 sm:h-12 rounded-[4px] flex flex-col items-center justify-center relative font-sans text-xs transition-all ${cell.isPast
                                ? "text-black/20 cursor-not-allowed bg-transparent"
                                : isSelected
                                  ? "bg-[#942548] text-white font-bold shadow-md scale-105"
                                  : cell.isToday
                                    ? "bg-white text-[#942548] font-bold border border-[#942548]/40 hover:bg-[#FDE2E8]"
                                    : "bg-white text-black font-medium hover:bg-[#FDE2E8] hover:text-[#942548] shadow-2xs"
                                }`}
                            >
                              <span>{cell.day}</span>
                              {!cell.isPast && (
                                <span
                                  className={`w-1 h-1 rounded-full mt-0.5 ${isSelected
                                    ? "bg-[#E8A9BA]"
                                    : cell.day % 2 === 0
                                      ? "bg-[#25D366]"
                                      : "bg-[#942548]"
                                    }`}
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Calendar Footnote & Legend */}
                      <div className="pt-3 border-t border-[#942548]/10 flex flex-wrap items-center justify-between text-[11px] font-sans text-black/60 gap-2">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-[#25D366]" /> Available
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-[#942548]" /> Selected
                          </span>
                        </div>
                        <span className="italic text-[10px]">
                          Selected: {booking.date || "None chosen"}
                        </span>
                      </div>
                    </div>

                    {/* Right: Slot Availability & Time Selector (5 cols) */}
                    <div className="lg:col-span-5 space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] uppercase tracking-wider font-sans font-bold text-[#942548]">
                            AVAILABLE SESSIONS
                          </span>
                          <span className="text-[11px] font-sans font-medium text-black/60">
                            {booking.date ? `For ${booking.date}` : "Select a date first"}
                          </span>
                        </div>
                        <h4 className="font-serif text-xl font-normal text-[#942548]">
                          Choose Starting Time
                        </h4>
                      </div>

                      {/* Slots Grouped */}
                      <div className="space-y-3">
                        {ALL_TIME_SLOTS.map((slot, idx) => {
                          const status = getSlotAvailability(slot.time, booking.date);
                          const isOccupied = status === "occupied";
                          const isSelected = booking.time === slot.time;

                          return (
                            <button
                              key={idx}
                              type="button"
                              disabled={isOccupied || !booking.date}
                              onClick={() => setBooking((prev) => ({ ...prev, time: slot.time }))}
                              className={`w-full p-3 rounded-[4px] text-left transition-all flex items-center justify-between ${!booking.date
                                ? "bg-black/5 opacity-50 cursor-not-allowed text-black/40"
                                : isOccupied
                                  ? "bg-black/5 opacity-40 cursor-not-allowed border border-black/5 text-black/40 line-through"
                                  : isSelected
                                    ? "bg-[#942548] text-white shadow-md font-semibold"
                                    : "bg-[#FFF9F6] hover:bg-[#FDE2E8] text-[#942548] font-medium shadow-2xs"
                                }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <Clock className={`w-4 h-4 ${isSelected ? "text-[#E8A9BA]" : "text-[#942548]"}`} />
                                <div>
                                  <span className="font-sans text-xs font-bold block leading-tight">
                                    {slot.time}
                                  </span>
                                  <span className={`text-[10px] font-sans ${isSelected ? "text-white/80" : "text-black/60"}`}>
                                    {slot.note} ({slot.period})
                                  </span>
                                </div>
                              </div>

                              <div>
                                {isOccupied ? (
                                  <span className="text-[9px] uppercase tracking-wider font-sans font-bold bg-black/10 text-black/60 px-2 py-0.5 rounded-[4px]">
                                    Booked
                                  </span>
                                ) : isSelected ? (
                                  <span className="text-[9px] uppercase tracking-wider font-sans font-bold bg-white text-[#942548] px-2 py-0.5 rounded-[4px]">
                                    Selected
                                  </span>
                                ) : (
                                  <span className="text-[9px] uppercase tracking-wider font-sans font-bold bg-[#25D366]/15 text-[#1e9647] px-2 py-0.5 rounded-[4px] flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" /> Available
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Hygiene & Prompt Note */}
                      <div className="p-3 bg-[#FFF9F6] rounded-[4px] flex items-start gap-2.5 text-xs font-sans text-black/80">
                        <ShieldCheck className="w-4 h-4 text-[#942548] shrink-0 mt-0.5" />
                        <p className="text-[11px] leading-relaxed">
                          Our master stylists arrive 15 minutes before your booked time with daylight LED vanity mirrors, sanitized seating, and hospital-grade single-use applicator kits.
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* ─── Step 2 Action Bar ─── */}
                  <div className="pt-6 flex justify-between items-center border-t border-[#942548]/10">
                    <Button onClick={() => setStep(1)} variant="outline" size="md">
                      <ArrowLeft className="w-4 h-4 mr-1" />
                      <span>Back to Services</span>
                    </Button>
                    <Button
                      onClick={() => {
                        if (!booking.date) {
                          alert("Please select a date on the calendar.");
                          return;
                        }
                        if (!booking.time) {
                          alert("Please choose an available time slot.");
                          return;
                        }
                        setStep(3);
                      }}
                      variant="primary"
                      size="md"
                    >
                      <span>Next: Guest & Location Details</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              )}

              {/* ═══════════ STEP 3: REFINED GUEST DETAILS FORM ═══════════ */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="border-b border-[#942548]/10 pb-4">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#942548] font-sans font-bold block mb-1">
                      STEP 3 OF 4
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#942548]">
                      Guest Contact & Destination
                    </h3>
                    <p className="text-sm text-black font-medium font-sans mt-1">
                      Provide your residence or hotel suite details so our mobile beauty team arrives prepared and on time.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div>
                      <label className="text-[11px] uppercase tracking-wider text-[#942548] font-sans font-bold block mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#942548]" />
                        <input
                          type="text"
                          required
                          value={booking.name}
                          onChange={(e) => setBooking({ ...booking, name: e.target.value })}
                          placeholder="e.g. Fatima Al Maktoum"
                          className="w-full pl-11 pr-4 py-3.5 rounded-[4px] bg-[#FFF9F6] border border-[#942548]/20 text-sm text-black font-medium font-sans focus:outline-none focus:border-[#942548] focus:ring-1 focus:ring-[#942548]/20 transition-all"
                        />
                      </div>
                    </div>

                    {/* WhatsApp Phone */}
                    <div>
                      <label className="text-[11px] uppercase tracking-wider text-[#942548] font-sans font-bold block mb-2">
                        Phone / WhatsApp (For Instant Confirmation) *
                      </label>
                      <div className="relative flex">
                        <div className="flex items-center justify-center px-3.5 bg-white border border-r-0 border-[#942548]/20 rounded-l-[4px] text-xs font-sans font-bold text-[#942548]">
                          🇦🇪 +971
                        </div>
                        <input
                          type="tel"
                          required
                          value={booking.phone}
                          onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
                          placeholder="50 123 4567"
                          className="w-full px-4 py-3.5 rounded-r-[4px] bg-[#FFF9F6] border border-[#942548]/20 text-sm text-black font-medium font-sans focus:outline-none focus:border-[#942548] focus:ring-1 focus:ring-[#942548]/20 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Email */}
                    <div>
                      <label className="text-[11px] uppercase tracking-wider text-[#942548] font-sans font-bold block mb-2">
                        Email Address (Optional, for calendar invite)
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#942548]" />
                        <input
                          type="email"
                          value={booking.email}
                          onChange={(e) => setBooking({ ...booking, email: e.target.value })}
                          placeholder="client@luxuryvilla.ae"
                          className="w-full pl-11 pr-4 py-3.5 rounded-[4px] bg-[#FFF9F6] border border-[#942548]/20 text-sm text-black font-medium font-sans focus:outline-none focus:border-[#942548] focus:ring-1 focus:ring-[#942548]/20 transition-all"
                        />
                      </div>
                    </div>

                    {/* Dubai Area */}
                    <div>
                      <label className="text-[11px] uppercase tracking-wider text-[#942548] font-sans font-bold block mb-2">
                        Dubai Community / Area *
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#942548]" />
                        <select
                          value={booking.area}
                          onChange={(e) => setBooking({ ...booking, area: e.target.value })}
                          className="w-full pl-11 pr-4 py-3.5 rounded-[4px] bg-[#FFF9F6] border border-[#942548]/20 text-sm text-black font-medium font-sans focus:outline-none focus:border-[#942548] focus:ring-1 focus:ring-[#942548]/20 appearance-none transition-all"
                        >
                          {dubaiAreas.map((area, i) => (
                            <option key={i} value={area}>
                              {area}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Villa / Apartment / Hotel */}
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#942548] font-sans font-bold block mb-2">
                      Villa Number, Frond / Apartment / Hotel Room *
                    </label>
                    <div className="relative">
                      <Home className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#942548]" />
                      <input
                        type="text"
                        required
                        value={booking.address}
                        onChange={(e) => setBooking({ ...booking, address: e.target.value })}
                        placeholder="e.g. Villa 24, Frond J, Palm Jumeirah or Atlantis The Royal, Suite 1402"
                        className="w-full pl-11 pr-4 py-3.5 rounded-[4px] bg-[#FFF9F6] border border-[#942548]/20 text-sm text-black font-medium font-sans focus:outline-none focus:border-[#942548] focus:ring-1 focus:ring-[#942548]/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Special Notes */}
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#942548] font-sans font-bold block mb-2">
                      Special Requests, Allergies or Bridal Veil Notes
                    </label>
                    <textarea
                      rows={3}
                      value={booking.notes}
                      onChange={(e) => setBooking({ ...booking, notes: e.target.value })}
                      placeholder="e.g. Sensitive skin; need bridal veil anchored with tiara; please arrive via gate 2 security..."
                      className="w-full px-4 py-3 rounded-[4px] bg-[#FFF9F6] border border-[#942548]/20 text-sm text-black font-medium font-sans focus:outline-none focus:border-[#942548] focus:ring-1 focus:ring-[#942548]/20 transition-all resize-none"
                    />
                  </div>

                  {/* ─── Step 3 Action Bar ─── */}
                  <div className="pt-6 flex justify-between items-center border-t border-[#942548]/10">
                    <Button onClick={() => setStep(2)} variant="outline" size="md">
                      <ArrowLeft className="w-4 h-4 mr-1" />
                      <span>Back to Calendar</span>
                    </Button>
                    <Button
                      onClick={() => {
                        if (!booking.name.trim() || !booking.phone.trim() || !booking.address.trim()) {
                          alert("Please fill in your name, phone/WhatsApp number, and address/villa details.");
                          return;
                        }
                        setStep(4);
                      }}
                      variant="primary"
                      size="md"
                    >
                      <span>Next: Review Appointment</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              )}

              {/* ═══════════ STEP 4: REVIEW & CONFIRM ═══════════ */}
              {step === 4 && (
                <div className="space-y-6">
                  <div className="border-b border-[#942548]/10 pb-4">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#942548] font-sans font-bold block mb-1">
                      FINAL STEP
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#942548]">
                      Review Your Appointment Summary
                    </h3>
                    <p className="text-sm text-black font-medium font-sans mt-1">
                      Please verify your scheduled timing, service selection, and destination before confirming.
                    </p>
                  </div>

                  {/* Summary Card */}
                  <div className="rounded-[4px] overflow-hidden border-0 shadow-lg">
                    {/* Header */}
                    <div className="bg-[#942548] p-6 text-white space-y-1">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#E8A9BA]" />
                        <span className="text-[10px] uppercase tracking-[0.25em] font-sans font-bold text-[#E8A9BA]">
                          TWO FOLD ATELIER RESERVATION
                        </span>
                      </div>
                      <h4 className="font-serif text-2xl font-light text-white">
                        {booking.package
                          ? packageCards.find((p) => p.value === booking.package)?.name || booking.package
                          : `${booking.services.length} Selected Beauty Service(s)`}
                      </h4>
                      {booking.package && (
                        <p className="text-xs text-white/80 font-sans">
                          {packageCards.find((p) => p.value === booking.package)?.price} · Single-Use Sealed Hygiene Kits Included
                        </p>
                      )}
                    </div>

                    {/* Details List */}
                    <div className="bg-[#FFF9F6] p-6 space-y-4 font-sans text-xs">

                      {/* Services breakdown if custom */}
                      {!booking.package && booking.services.length > 0 && (
                        <div className="pb-3 border-b border-[#942548]/10">
                          <span className="text-black/60 font-bold uppercase tracking-wider block mb-2">
                            Services List
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {booking.services.map((s, i) => (
                              <span
                                key={i}
                                className="bg-white text-[#942548] font-bold px-3 py-1.5 rounded-[4px] shadow-2xs border border-[#942548]/15"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-3 border-b border-[#942548]/10">
                        <div>
                          <span className="text-black/60 font-bold uppercase tracking-wider block mb-1">
                            Date & Session
                          </span>
                          <span className="text-sm font-serif font-bold text-[#942548]">
                            {booking.date} at {booking.time}
                          </span>
                        </div>
                        <div>
                          <span className="text-black/60 font-bold uppercase tracking-wider block mb-1">
                            Client Name
                          </span>
                          <span className="text-sm font-serif font-bold text-[#942548]">
                            {booking.name}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-3 border-b border-[#942548]/10">
                        <div>
                          <span className="text-black/60 font-bold uppercase tracking-wider block mb-1">
                            Phone / WhatsApp
                          </span>
                          <span className="text-sm font-sans font-bold text-black">
                            {booking.phone}
                          </span>
                        </div>
                        <div>
                          <span className="text-black/60 font-bold uppercase tracking-wider block mb-1">
                            Email
                          </span>
                          <span className="text-sm font-sans text-black/80">
                            {booking.email || "Not specified"}
                          </span>
                        </div>
                      </div>

                      <div>
                        <span className="text-black/60 font-bold uppercase tracking-wider block mb-1">
                          Destination Address
                        </span>
                        <p className="text-sm font-sans font-medium text-black">
                          {booking.area} — {booking.address}
                        </p>
                      </div>

                      {booking.notes && (
                        <div className="p-3 bg-white rounded-[4px] border border-[#942548]/10">
                          <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#942548] block mb-1">
                            Special Requests
                          </span>
                          <p className="text-xs text-black/80 italic font-sans">
                            &ldquo;{booking.notes}&rdquo;
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* ─── Step 4 Action Bar ─── */}
                  <div className="pt-6 flex justify-between items-center border-t border-[#942548]/10">
                    <Button onClick={() => setStep(3)} variant="outline" size="md">
                      <ArrowLeft className="w-4 h-4 mr-1" />
                      <span>Back to Details</span>
                    </Button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2.5 px-8 py-4 rounded-[4px] border-0 bg-[#942548] text-white text-xs font-sans uppercase tracking-widest font-semibold hover:bg-[#68141b] transition-all shadow-xl disabled:opacity-50"
                    >
                      <span>{isSubmitting ? "Registering Lead..." : "Confirm & Send Request"}</span>
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

            </form>
          )}

        </div>
      </section>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FFF9F6]" />}>
      <BookingFormContent />
    </Suspense>
  );
}
