import Link from "next/link";
import { Check, Star, MessageCircle, ArrowRight } from "lucide-react";
import { getFAQs } from "@/lib/data";
import { getApiPackages } from "@/lib/api";
import SectionLabel from "@/components/ui/SectionLabel";
import { FAQJsonLd } from "@/components/seo/JsonLd";

export const metadata = {
  title: "Curated Packages & Bundles | Two Fold Beauty Salon Dubai",
  description:
    "Explore luxury bridal, party, and henna beauty packages in Dubai. Transparent pricing with complimentary trial sessions for brides.",
};

export default async function PackagesPage() {
  const packages = await getApiPackages();
  const faqs = getFAQs().slice(0, 4);

  return (
    <div className="pt-32 pb-24 bg-[var(--bg)] min-h-screen">
      <FAQJsonLd faqs={faqs} />
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-20 text-center">
        <SectionLabel text="Bespoke Collections" alignment="center" />
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-[var(--primary)] tracking-tight mt-4">
          Curated Beauty <span className="italic font-normal">Packages</span>
        </h1>
        <p className="max-w-2xl mx-auto text-xs sm:text-sm text-[var(--text)]/75 font-sans mt-6 leading-relaxed">
          Comprehensive transformations curated for weddings, royal gala evenings, and special celebrations. All bridal packages include complimentary personalized trial consultations.
        </p>
      </section>

      {/* Package Cards Grid (Strictly 4px radius, ZERO borders) */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`p-8 sm:p-12 rounded-[4px] transition-all duration-300 relative flex flex-col justify-between shadow-sm ${
                pkg.popular
                  ? "bg-[var(--primary)] text-white"
                  : "bg-[var(--card-bg)] text-[var(--text)]"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3.5 right-8 bg-[#C8A49F] text-[var(--primary)] text-[10px] uppercase tracking-widest font-sans font-bold px-4 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                  <Star className="w-3 h-3 fill-current" />
                  <span>Most Requested</span>
                </div>
              )}

              <div>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-6">
                  <div>
                    <span
                      className={`text-[10px] uppercase tracking-widest font-sans block mb-1 ${
                        pkg.popular ? "text-[#E8C4B8]" : "text-[var(--primary)]"
                      }`}
                    >
                      Two Fold Collection
                    </span>
                    <h3 className="font-serif text-3xl font-normal leading-tight">
                      {pkg.name}
                    </h3>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="text-xs uppercase font-sans tracking-widest opacity-80 block">
                      AED
                    </span>
                    <span className="font-serif text-4xl sm:text-5xl font-light">
                      {pkg.price.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="py-6 space-y-4">
                  {pkg.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3.5 text-xs sm:text-sm font-sans font-light leading-relaxed"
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
              </div>

              {/* Booking Actions (Filled pills, zero borders) */}
              <div className="pt-6 flex flex-col sm:flex-row items-center gap-4">
                <Link
                  href={`/book?package=${encodeURIComponent(pkg.name)}`}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-xs font-sans tracking-widest uppercase font-medium transition-all ${
                    pkg.popular
                      ? "bg-white text-[var(--primary)] hover:bg-[#FBF1EE]"
                      : "bg-[var(--primary)] text-white hover:opacity-90"
                  }`}
                >
                  <span>Reserve Package</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={`https://wa.me/971505088827?text=${encodeURIComponent(
                    `Hello Two Fold Beauty, I would like to inquire about the ${pkg.name} package.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-sans tracking-widest uppercase font-medium transition-all ${
                    pkg.popular
                      ? "bg-white/15 text-white hover:bg-white/25"
                      : "bg-[#25D366] text-white hover:opacity-95"
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Inquire</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Package FAQs (Strictly 4px radius, ZERO borders) */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 pt-16">
        <SectionLabel text="Package Queries" alignment="center" />
        <h2 className="font-serif text-3xl font-light text-[var(--primary)] text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="p-6 rounded-[4px] bg-[var(--card-bg)] space-y-2 shadow-sm"
            >
              <h3 className="font-serif text-lg font-medium text-[var(--primary)]">
                {faq.question}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text)]/75 font-sans leading-relaxed font-light">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
