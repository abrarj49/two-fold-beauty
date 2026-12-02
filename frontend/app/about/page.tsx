import PageHero from "@/components/media/PageHero";
import HomeCtaStrip from "@/components/home/HomeCtaStrip";
import pagesData from "@/data/pages.json";
import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  FileText,
  Phone,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";

/* ─── Professional Luxury Icons for Pillars ─── */
function IconExcellenceRibbon({ size = 26, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="8" r="6" />
      <path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12" />
    </svg>
  );
}

function IconPassionHeart({ size = 26, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function IconTrustShield({ size = 26, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function IconPersonalizedUsers({ size = 26, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export const metadata = {
  title: "About Us | Two Fold Beauty Salon Dubai",
  description:
    "An unhurried luxury mobile beauty atelier bringing couture makeup, hair styling, organic henna, and wellness directly to residences across Dubai. Licensed by Dubai DET.",
};

export default function AboutPage() {
  const aboutData = pagesData.about;

  const corePillars = [
    {
      icon: IconExcellenceRibbon,
      title: "Excellence",
      subtitle: "Uncompromising Quality",
      desc: "Uncompromising quality and European prestige formulas in every beauty transformation we deliver.",
    },
    {
      icon: IconPassionHeart,
      title: "Passion",
      subtitle: "Dedicated Artistry",
      desc: "Genuine love for couture beauty artistry, bespoke care, and complete client satisfaction.",
    },
    {
      icon: IconTrustShield,
      title: "Trust",
      subtitle: "Certified & Licensed",
      desc: "Licensed by Dubai DET (License #1654268), medically tested artists, and hospital-grade hygiene.",
    },
    {
      icon: IconPersonalizedUsers,
      title: "Personalized",
      subtitle: "Tailored to You",
      desc: "Tailored mobile salon services that celebrate and elevate your unique, authentic beauty.",
    },
  ];

  return (
    <div className="w-full bg-[#FFF9F6] min-h-screen selection:bg-[#942548] selection:text-white">
      {/* ─── 1. Luxury PageHero ─── */}
      <PageHero
        media={aboutData.hero as any}
        scriptTitle="About Two Fold"
        statement="Two Fold Beauty Salon brings luxury salon care directly to your home, villa, or hotel in Dubai. Our licensed makeup artists, hairstylists, nail technicians, and henna experts ensure an unhurried, hygienic, and unforgettable experience."
      />

      {/* ─── 2. Section: Our Story & Atelier Vision (Asymmetric Split) ─── */}
      <section className="py-16 sm:py-24 px-6 sm:px-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left: Narrative (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#942548] font-sans font-bold block">
              HERITAGE & CRAFTSMANSHIP
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#942548] tracking-tight leading-[1.12]">
              Where Couture Artistry Meets <span className="italic font-normal">Private Sanctuary</span>
            </h2>
            <div className="space-y-4 text-black font-medium font-sans text-sm sm:text-base leading-relaxed">
              <p>
                Two Fold Beauty was founded with an unhurried, bespoke vision: to provide exceptional, private beauty sanctuary services that honor every woman&apos;s unique individuality and elegance. Based in Dubai, we specialize in curating unforgettable looks for life&apos;s most defining moments — from royal weddings and red-carpet galas to weekly personal wellness rituals.
              </p>
              <p>
                Our master team combines time-honored Arabian beauty heritage with contemporary European runway techniques. We bring elite bridal makeup artistry, precision Hollywood curls, sculptured updos, organic dark-stain henna mandalas, Russian gel manicures, and hydra-glow facial treatments directly to your residence, villa, or hotel suite.
              </p>
              <p>
                Licensed and certified by Dubai&apos;s Department of Economy and Tourism (DET), we uphold hospital-grade sterilization protocols, 100% single-use kits, and attentive, discreet concierge care.
              </p>
            </div>
          </div>

          {/* Right: Atelier Visual (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-[4px] border-0 overflow-hidden shadow-2xl bg-white">
              <Image
                src="/media/luxury_salon_sanctuary.webp"
                alt="Two Fold Beauty Atelier & Private Sanctuary Dubai"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 500px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[10px] uppercase tracking-widest text-[#E8A9BA] font-sans font-semibold block mb-1">
                  Private Sanctuary Experience
                </span>
                <p className="font-serif text-lg font-light leading-snug">
                  Delivered with clinical hygiene and unhurried grace directly to your door.
                </p>
              </div>
            </div>

            {/* Floating Atelier Stamp */}
            <div className="hidden sm:block absolute -top-5 -right-5 bg-[#942548] text-white p-4 rounded-[4px] shadow-xl border-0 max-w-[170px] text-center">
              <Sparkles className="w-5 h-5 mx-auto mb-1 text-[#E8A9BA]" />
              <span className="text-[10px] uppercase tracking-wider font-sans font-bold block">
                Dubai&apos;s Elite
              </span>
              <span className="text-xs font-serif italic text-white/90">
                Mobile Atelier
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* ─── 4. Section: Atelier Pillars & Values (4 Clean Cards) ─── */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#942548] font-sans font-bold block mb-2">
              OUR GUIDING PRINCIPLES
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#942548] tracking-tight">
              Values That Define <span className="italic font-normal">Two Fold</span>
            </h2>
            <p className="text-sm text-black font-medium font-sans mt-3">
              Every appointment is anchored in clinical safety, artisanal craft, and genuine care for your comfort.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {corePillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#942548] text-white p-8 sm:p-9 rounded-[4px] border-0 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group"
                >
                  {/* Centered Professional Icon */}
                  <div className="w-14 h-14 rounded-full bg-white/10 text-[#E8A9BA] flex items-center justify-center mb-5 shadow-xs group-hover:scale-110 group-hover:bg-white group-hover:text-[#942548] transition-all duration-300">
                    <IconComp size={28} />
                  </div>

                  {/* Centered Subtitle */}
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#E8A9BA] font-sans font-bold block mb-1.5 text-center">
                    {pillar.subtitle}
                  </span>

                  {/* Centered Title */}
                  <h3 className="font-serif text-2xl font-normal text-white mb-3 text-center">
                    {pillar.title}
                  </h3>

                  {/* Centered Description */}
                  <p className="text-xs sm:text-sm text-white/80 font-medium font-sans leading-relaxed text-center max-w-[240px]">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 5. Section: Meet Our Founder (Rowda Sultan) ─── */}
      {/* ─── 5. Section: Meet Our Founder (Farzana Waheed) ─── */}
      <section className="py-16 sm:py-24 px-6 sm:px-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left: Founder Portrait (5 cols) */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative aspect-[4/5] rounded-[4px] border-0 overflow-hidden shadow-2xl bg-white">
              <Image
                src="/media/twofold_founder_portrait.webp"
                alt="Farzana Maqbool Waheed Akhtar - Founder of Twofold Makeup Services"
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 450px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#200508]/80 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 text-white">
                <h3 className="font-serif text-2xl font-normal mb-0.5">
                  Farzana Waheed
                </h3>
                <p className="text-xs uppercase tracking-widest text-[#E8A9BA] font-sans font-semibold">
                  Founder & Atelier Director
                </p>
              </div>
            </div>
          </div>

          {/* Right: Founder Narrative (7 cols) */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#942548] font-sans font-bold block">
              ATELIER LEADERSHIP
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#942548] tracking-tight leading-[1.12]">
              Meet Our Founder, <span className="italic font-normal">Farzana Waheed</span>
            </h2>
            <div className="space-y-4 text-black font-medium font-sans text-sm sm:text-base leading-relaxed">
              <p>
                Farzana Maqbool Waheed Akhtar established Twofold Makeup Services with an uncompromising mission: to give discerning women across Dubai a serene, private alternative to noisy salons, allowing them to feel radiant, poised, and confident on their most defining days.
              </p>
              <p>
                Specializing in couture bridal makeup, Hollywood red-carpet hair sculpturing, and exquisite organic henna art, Farzana personally ensures the highest standards of craft, certifying every senior artist and therapist dispatched to private villas and luxury hotel suites.
              </p>
              <p>
                Her philosophy marries classic royal glamour with modern European aesthetics for luminous, skin-first radiance. With utmost respect for client privacy and sterile hospital-grade protocols, Twofold has grown into Dubai&apos;s trusted mobile atelier for royal families, brides, and modern women alike.
              </p>
            </div>

            {/* Founder Quote Card */}
            <div className="p-6 rounded-[4px] bg-white border-l-4 border-[#942548] shadow-sm">
              <p className="font-serif italic text-base sm:text-lg text-[#942548] leading-snug">
                &ldquo;True beauty is not about masking who you are; it is about unveiling your most poised, radiant self in the peaceful sanctuary of your own home.&rdquo;
              </p>
              <span className="text-xs font-sans font-bold uppercase tracking-wider text-black block mt-2">
                — Farzana Waheed, Founder & Owner
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* ─── 6. Section: Official Business License & Commercial Registration (The Verified Box) ─── */}
      <section className="py-12 sm:py-16 px-6 sm:px-10 max-w-5xl mx-auto">
        <div className="bg-[#FFF5F7] rounded-[4px] border-0 p-8 sm:p-12 shadow-xl relative overflow-hidden">

          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-[4px] bg-[#942548] text-white text-[11px] font-sans font-bold uppercase tracking-[0.2em] shadow-sm mb-4">
              <ShieldCheck className="w-4 h-4 text-[#E8A9BA]" />
              <span>Verified & Licensed</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#942548] tracking-tight">
              Official Business License
            </h2>
            <p className="text-xs sm:text-sm text-black font-medium font-sans mt-2 leading-relaxed">
              Twofold Makeup Services is officially registered and licensed under the Government of Dubai Department of Economy and Tourism (Dubai DET) under Trader License No. 1654268 (DE@AE Tier 1), fully adhering to all health, hygiene, and consumer protection protocols.
            </p>
          </div>

          {/* Two-Column Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-6 border-y border-[#942548]/15 text-sm font-sans">

            {/* Column 1: Commercial Registration Details */}
            <div className="space-y-4">
              <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-[#942548] pb-1 border-b border-[#942548]/10 flex items-center gap-2">
                <FileText className="w-3.5 h-3.5" />
                <span>License Details</span>
              </h4>

              <div className="grid grid-cols-3 gap-2 py-1">
                <span className="text-black/70 font-medium">Trade Name:</span>
                <span className="col-span-2 font-bold text-black">TWOFOLD MAKEUP SERVICES (تو فولد لخدمات المكياج)</span>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1">
                <span className="text-black/70 font-medium">Establishment Owner:</span>
                <span className="col-span-2 font-bold text-black">FARZANA MAQBOOL WAHEED AKHTAR (100% Share)</span>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1">
                <span className="text-black/70 font-medium">License Number:</span>
                <span className="col-span-2 font-bold text-[#942548] tracking-wider font-mono">1654268</span>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1">
                <span className="text-black/70 font-medium">License Type:</span>
                <span className="col-span-2 font-bold text-black">Dubai DET Trader License (رخصة تاجر - DE@AE Tier 1)</span>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1">
                <span className="text-black/70 font-medium">Commercial Activities:</span>
                <span className="col-span-2 font-medium text-black">Makeup, Hairdressing & Henna Services (Code: 930215)</span>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1">
                <span className="text-black/70 font-medium">Validity Period:</span>
                <span className="col-span-2 font-medium text-black">19-Sep-2026 to 18-Sep-2027</span>
              </div>
            </div>

            {/* Column 2: Official Contact & Verification */}
            <div className="space-y-4">
              <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-[#942548] pb-1 border-b border-[#942548]/10 flex items-center gap-2">
                <Phone className="w-3.5 h-3.5" />
                <span>Contact & Verification</span>
              </h4>

              <div className="grid grid-cols-3 gap-2 py-1">
                <span className="text-black/70 font-medium">Registered Mobile:</span>
                <a href="tel:+971527605106" className="col-span-2 font-bold text-[#942548] hover:underline font-mono">
                  +971 52 760 5106
                </a>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1">
                <span className="text-black/70 font-medium">Registered Email:</span>
                <a href="mailto:farzanawaheed1984@gmail.com" className="col-span-2 font-bold text-[#942548] hover:underline">
                  farzanawaheed1984@gmail.com
                </a>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1">
                <span className="text-black/70 font-medium">Official E-Store:</span>
                <a href="https://www.instagram.com/hajraw" target="_blank" rel="noopener noreferrer" className="col-span-2 font-bold text-[#942548] hover:underline">
                  @hajraw (Instagram)
                </a>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1">
                <span className="text-black/70 font-medium">Jurisdiction:</span>
                <span className="col-span-2 font-bold text-black">Government of Dubai, United Arab Emirates</span>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1">
                <span className="text-black/70 font-medium">Service Coverage:</span>
                <span className="col-span-2 font-medium text-black">All Dubai Residences, Palm Jumeirah, Emirates Hills & Hotels</span>
              </div>
            </div>

          </div>

          {/* Download & Verification Action */}
          <div className="pt-8 text-center space-y-2">
            <a
              href="https://wa.me/971527605106?text=Hello%20Twofold%20Makeup%20Services%2C%20I%20would%20like%20to%20verify%20your%20official%20Dubai%20DET%20Trader%20License%20No.%201654268."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#942548] text-white text-xs uppercase tracking-widest font-semibold shadow-lg hover:bg-[#68141b] transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>Verify Official Dubai DET License (#1654268)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <p className="text-[11px] text-black/60 font-sans">
              Click to confirm commercial registration approved by Dubai Department of Economy and Tourism.
            </p>
          </div>

        </div>
      </section>

      {/* ─── 7. Luxury Framed Dark Pink CTA Banner ─── */}
      <HomeCtaStrip bgClass="bg-[#FFF9F6]" />

    </div>
  );
}
