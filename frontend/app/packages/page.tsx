import Link from "next/link";
import Image from "next/image";
import { Check, Star, ArrowRight } from "lucide-react";
import { IconWhatsApp } from "@/components/icons/SalonIcons";
import { getApiPackages } from "@/lib/api";
import { getFAQs } from "@/lib/data";
import { FAQJsonLd } from "@/components/seo/JsonLd";
import SectionLabel from "@/components/ui/SectionLabel";
import PackagesFaq from "@/components/packages/PackagesFaq";

export const metadata = {
  title: "Curated Packages & Bundles | Two Fold Beauty Salon Dubai",
  description:
    "Explore luxury bridal, party, and henna beauty packages in Dubai. Transparent pricing with complimentary trial sessions for brides.",
};

const PACKAGE_IMAGES: Record<string, string> = {
  "bridal-gold": "/media/bridal_makeup_with_gold_details.webp",
  "bridal-platinum": "/media/luxury_bridal_makeup_application_hero.webp",
  "party-glam": "/media/dramatic_party_makeup.webp",
  "henna-bridal": "/media/arabic_bridal_henna_design.webp",
};

export default async function PackagesPage() {
  const packages = await getApiPackages();
  const faqs = getFAQs().slice(0, 4);

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#FFF9F6] min-h-screen text-[#200508]">
      <FAQJsonLd faqs={faqs} />

      {/* Hero Banner */}
      <section className="max-w-6xl mx-auto px-6 sm:px-8 mb-14 text-center">
        <SectionLabel text="Bespoke Collections" alignment="center" />
        <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#942548] tracking-tight mt-4">
          Curated Beauty <span className="italic font-normal">Packages</span>
        </h1>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-black font-medium font-sans mt-4 leading-relaxed">
          Comprehensive transformations curated for weddings, royal gala evenings, and special celebrations. All bridal packages include complimentary personalized trial consultations.
        </p>
      </section>

      {/* ─── Curated Package Cards: Left Picture + Right Headings, Bullets, CTA ─── */}
      <section className="max-w-6xl mx-auto px-6 sm:px-8 mb-24">
        <div className="space-y-8">
          {packages.map((pkg) => {
            const imageSrc =
              PACKAGE_IMAGES[pkg.slug] ||
              "/media/luxury_bridal_makeup_application_hero.webp";

            return (
              <div
                key={pkg.id}
                className="bg-white rounded-[4px] border-0 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                {/* ─── Left Side: Package Photograph ─── */}
                <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-[380px] overflow-hidden bg-[#FDE2E8]">
                  <Image
                    src={imageSrc}
                    alt={pkg.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                  {pkg.popular && (
                    <div className="absolute top-4 left-4 bg-[#942548] text-white text-[10px] uppercase tracking-widest font-sans font-bold px-3 py-1.5 rounded-[4px] flex items-center gap-1.5 shadow-md">
                      <Star className="w-3 h-3 fill-current text-[#E8A9BA]" />
                      <span>Most Requested</span>
                    </div>
                  )}

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] uppercase tracking-widest font-sans font-semibold text-[#E8A9BA] block">
                      All-Inclusive Mobile Service
                    </span>
                    <span className="font-serif text-lg font-medium drop-shadow-sm">
                      Delivered Across Dubai
                    </span>
                  </div>
                </div>

                {/* ─── Right Side: Top Headings & Price, Middle Bullets, Bottom CTA ─── */}
                <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 pb-4 border-b border-[#942548]/15">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.25em] font-sans font-bold text-[#942548] block mb-1">
                          Two Fold Collection
                        </span>
                        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#942548] leading-tight">
                          {pkg.name}
                        </h3>
                      </div>

                      <div className="text-left sm:text-right shrink-0">
                        <span className="text-[10px] uppercase font-sans tracking-widest text-black/60 font-semibold block">
                          AED
                        </span>
                        <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#942548]">
                          {pkg.price.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Middle: Bullet points */}
                    <div className="pt-4">
                      <span className="text-[11px] uppercase tracking-wider font-sans font-bold text-black/70 block mb-3">
                        Included In This Package:
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {pkg.features.map((feature, i) => (
                          <li
                            key={i}
                            className="flex items-center gap-2.5 text-xs sm:text-sm font-sans font-medium text-black"
                          >
                            <span className="w-4 h-4 rounded-full bg-[#942548] text-white flex items-center justify-center shrink-0">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Bottom: CTA Action Buttons */}
                  <div className="pt-5 border-t border-[#942548]/10 flex flex-wrap items-center gap-3.5">
                    <Link
                      href={`/book?package=${encodeURIComponent(pkg.name)}`}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[4px] text-xs font-sans tracking-widest uppercase font-semibold transition-all border-0 bg-[#942548] text-white hover:bg-[#68141b] shadow-md hover:shadow-lg"
                    >
                      <span>Reserve Package</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <a
                      href={`https://wa.me/971527605106?text=${encodeURIComponent(
                        `Hello Two Fold Beauty, I would like to inquire about the ${pkg.name} package.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[4px] text-xs font-sans tracking-widest uppercase font-semibold transition-all border-0 bg-[#25D366] text-white hover:bg-[#20ba59] shadow-sm hover:shadow-md"
                    >
                      <IconWhatsApp size={16} />
                      <span>WhatsApp Inquire</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── Interactive Luxury Package FAQs (Accordion + Concierge Desk) ─── */}
      <PackagesFaq />
    </div>
  );
}
