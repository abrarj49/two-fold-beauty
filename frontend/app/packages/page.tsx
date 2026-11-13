import Image from "next/image";
import { Check, Star, MessageCircle, ArrowRight } from "lucide-react";
import { getFAQs } from "@/lib/data";
import { getApiPackages } from "@/lib/api";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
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
    <div className="pt-32 pb-24 bg-[#FBF1EE]">
      <FAQJsonLd faqs={faqs} />
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-20 text-center">
        <SectionLabel text="Bespoke Collections" alignment="center" />
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-[#4D0E13] tracking-tight mt-4">
          Curated Beauty <span className="italic">Packages</span>
        </h1>
        <p className="max-w-2xl mx-auto text-xs sm:text-sm text-[#2A0A0D]/75 font-sans mt-6 leading-relaxed">
          Comprehensive transformations curated for weddings, royal gala evenings, and special celebrations. All bridal packages include complimentary personalized trial consultations.
        </p>
      </section>

      {/* Package Cards Grid */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`p-8 sm:p-12 rounded-3xl transition-all duration-300 relative flex flex-col justify-between ${
                pkg.popular
                  ? "bg-[#4D0E13] text-[#FFF9F6] shadow-2xl border-2 border-[#C8A49F]"
                  : "bg-[#FFF9F6] text-[#2A0A0D] border border-[#C8A49F]/30 hover:border-[#4D0E13]/30"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3.5 right-8 bg-[#C8A49F] text-[#4D0E13] text-[10px] uppercase tracking-widest font-sans font-bold px-4 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                  <Star className="w-3 h-3 fill-current" />
                  <span>Most Requested</span>
                </div>
              )}

              <div>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 border-b pb-6 border-current/15">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#C8A49F] font-sans block mb-1">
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
                <ul className="py-8 space-y-4">
                  {pkg.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3.5 text-xs sm:text-sm font-sans font-light leading-relaxed"
                    >
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          pkg.popular
                            ? "bg-[#C8A49F] text-[#4D0E13]"
                            : "bg-[#4D0E13] text-white"
                        }`}
                      >
                        <Check className="w-2.5 h-2.5" />
                      </span>
                      <span className="opacity-90">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Booking Actions */}
              <div className="pt-6 border-t border-current/15 flex flex-col sm:flex-row items-center gap-4">
                <Button
                  href={`/book?package=${encodeURIComponent(pkg.name)}`}
                  variant={pkg.popular ? "secondary" : "primary"}
                  size="md"
                  className="w-full sm:w-auto"
                >
                  <span>Reserve Package</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>

                <Button
                  href={`https://wa.me/971505088827?text=${encodeURIComponent(
                    `Hello Two Fold Beauty, I would like to inquire about the ${pkg.name} package.`
                  )}`}
                  variant="outline"
                  size="md"
                  className={
                    pkg.popular
                      ? "!text-white !border-white/30 hover:!bg-white/10 w-full sm:w-auto"
                      : "w-full sm:w-auto"
                  }
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  <span>WhatsApp Inquire</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Package FAQs */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 pt-16 border-t border-[#C8A49F]/20">
        <SectionLabel text="Package Queries" alignment="center" />
        <h2 className="font-serif text-3xl font-light text-[#4D0E13] text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#FFF9F6] border border-[#C8A49F]/25 space-y-2"
            >
              <h3 className="font-serif text-lg font-medium text-[#4D0E13]">
                {faq.question}
              </h3>
              <p className="text-xs sm:text-sm text-[#2A0A0D]/75 font-sans leading-relaxed font-light">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

