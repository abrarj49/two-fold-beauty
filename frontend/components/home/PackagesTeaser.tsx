import Link from "next/link";
import Image from "next/image";
import { Check, Star, ArrowRight } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { toMediaUrl } from "@/lib/media";

interface PackageItem {
  id: string;
  name: string;
  price: number;
  popular?: boolean;
  features: string[];
}

const packages: PackageItem[] = [
  {
    id: "bridal-platinum",
    name: "Bridal Platinum Ceremony",
    price: 3000,
    popular: true,
    features: [
      "Full couture bridal makeup with complimentary trial session",
      "Bridal hairstyling with trial & veil/accessory integration",
      "Full hands & feet intricate bridal henna application",
      "Premium faux lash application & emergency touch-up kit",
      "All-day wedding availability & priority booking",
      "Complimentary Mother-of-the-Bride makeup",
    ],
  },
  {
    id: "bridal-gold",
    name: "Bridal Gold Package",
    price: 2200,
    popular: false,
    features: [
      "Bridal makeup with trial session included",
      "Elegant bridal updo hairstyle & hair accessories placement",
      "Lash application & long-lasting photo-finish formula",
      "Touch-up kit provided for evening celebrations",
      "Up to 4 hours dedicated mobile service",
    ],
  },
  {
    id: "party-glam",
    name: "Party Glam Celebration",
    price: 650,
    popular: false,
    features: [
      "Custom party makeup application tailored to event lighting",
      "Sophisticated hairstyle, curls or sleek blowout",
      "Lash application included",
      "Up to 2 hours of mobile pampering",
      "High-end luxury cosmetic products",
    ],
  },
  {
    id: "henna-bridal",
    name: "Henna Bridal Exclusive",
    price: 500,
    popular: false,
    features: [
      "Full hands intricate henna design (palms and reverse)",
      "Full feet traditional or contemporary henna design",
      "Natural premium henna paste for rich deep stain",
      "4 to 6 hours meticulous hand artistry",
      "Aftercare instruction & essential oil seal",
    ],
  },
];

export default function PackagesTeaser() {
  return (
    <section className="py-24 sm:py-32 px-6 sm:px-8 bg-[var(--bg)] relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Sticky Editorial Photo & Intro (5 Cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
            <SectionLabel text="Curated Bundles" alignment="left" />
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[var(--primary)] tracking-tight leading-tight">
              Curated Beauty <span className="italic font-normal">Packages</span>
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text)]/75 font-sans leading-relaxed">
              Designed for brides, gala attendees, and celebrations where harmony across hair, makeup, and henna creates an unforgettable presence.
            </p>

            {/* Editorial Photo Card (Strictly 4px radius, ZERO borders) */}
            <div className="relative aspect-[4/5] rounded-[4px] overflow-hidden mt-6 shadow-sm">
              <Image
                src={toMediaUrl("/media/natural_elegant_bridal_makeup.webp")}
                alt="Two Fold Beauty Salon Packages"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary)]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[10px] uppercase tracking-widest text-[#E8C4B8] font-sans block mb-1">
                  The Two Fold Guarantee
                </span>
                <p className="font-serif text-lg font-light">
                  Complimentary Trials with all Bridal Bundles
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Scrolling Package Cards (7 Cols, strictly 4px radius, ZERO borders) */}
          <div className="lg:col-span-7 space-y-6">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`p-8 sm:p-10 rounded-[4px] transition-all duration-300 relative ${
                  pkg.popular
                    ? "bg-[var(--primary)] text-white shadow-sm"
                    : "bg-[var(--card-bg)] text-[var(--text)] shadow-sm"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3.5 right-6 bg-[#C8A49F] text-[var(--primary)] text-[10px] uppercase tracking-widest font-sans font-bold px-4 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                    <Star className="w-3 h-3 fill-current" />
                    <span>Most Coveted</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-6">
                  <div>
                    <span
                      className={`text-[10px] uppercase tracking-widest font-sans block mb-1 ${
                        pkg.popular ? "text-[#E8C4B8]" : "text-[var(--primary)]"
                      }`}
                    >
                      Bespoke Collection
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal">
                      {pkg.name}
                    </h3>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xs uppercase font-sans tracking-widest opacity-80">
                      AED
                    </span>
                    <span className="font-serif text-3xl sm:text-4xl font-light">
                      {pkg.price.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="py-4 space-y-3">
                  {pkg.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-xs sm:text-sm font-sans font-light leading-relaxed"
                    >
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          pkg.popular
                            ? "bg-[#E8C4B8] text-[var(--primary)]"
                            : "bg-[var(--primary)] text-white"
                        }`}
                      >
                        <Check className="w-2.5 h-2.5" />
                      </span>
                      <span className="opacity-90">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Book Package Action (Filled Pill Button, no borders) */}
                <div className="pt-4">
                  <Link
                    href={`/book?package=${encodeURIComponent(pkg.name)}`}
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-sans tracking-widest uppercase font-medium transition-all ${
                      pkg.popular
                        ? "bg-white text-[var(--primary)] hover:bg-[#FBF1EE]"
                        : "bg-[var(--primary)] text-white hover:opacity-90"
                    }`}
                  >
                    <span>Reserve Package</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
