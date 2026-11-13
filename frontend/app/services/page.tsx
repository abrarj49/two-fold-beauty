import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { getApiCategories, getApiServices } from "@/lib/api";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Services & Treatments | Two Fold Beauty Salon Dubai",
  description:
    "Explore our complete repertoire of mobile beauty services in Dubai: bridal & party makeup, couture hair styling, intricate henna, manicures, pedicures, and customized facial treatments.",
};

export default async function ServicesPage() {
  const [categories, allServices] = await Promise.all([
    getApiCategories(),
    getApiServices(),
  ]);

  return (
    <div className="pt-32 pb-24 bg-[#FBF1EE]">
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-20 text-center">
        <SectionLabel text="Repertoire of Artistry" alignment="center" />
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-[#4D0E13] tracking-tight mt-4">
          All Services, <span className="italic font-normal">In Your Space</span>
        </h1>
        <p className="max-w-2xl mx-auto text-xs sm:text-sm text-[#2A0A0D]/75 font-sans mt-6 leading-relaxed">
          Every appointment is tailored to your personal aesthetic, combining premier international formulations with unhurried attentiveness in your home or hotel suite.
        </p>
      </section>

      {/* Category Sections Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-24">
        {categories.map((category, index) => {
          const services = allServices.filter(
            (s) => s.categorySlug === category.slug
          );
          const labels =
            category.serviceLabels && category.serviceLabels.length > 0
              ? category.serviceLabels
              : services.map((s) => s.name);
          const isReversed = index % 2 === 1;

          return (
            <div
              key={category.slug}
              id={category.slug}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                isReversed ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Category Image (5 cols) */}
              <div
                className={`lg:col-span-5 relative aspect-[4/5] rounded-3xl overflow-hidden shadow-xl border border-[#C8A49F]/30 photo-warm-grade ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <Image
                  src={
                    category.heroImage?.startsWith("/")
                      ? category.heroImage
                      : `/${category.heroImage || "media/hero_beauty_salon_woman_face.webp"}`
                  }
                  alt={category.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                {category.priceRange && (
                  <div className="absolute top-4 left-4 bg-[#FFF9F6]/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-[#C8A49F]/40 text-[10px] uppercase tracking-widest font-sans font-semibold text-[#4D0E13]">
                    {category.priceRange}
                  </div>
                )}
              </div>

              {/* Category Content & Subservices (7 cols) */}
              <div
                className={`lg:col-span-7 space-y-6 ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#B88A6A]" />
                  <span className="text-[11px] uppercase tracking-[0.25em] text-[#C8A49F] font-sans font-semibold">
                    Category {index + 1 < 10 ? `0${index + 1}` : index + 1}
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#4D0E13]">
                  {category.name}
                </h2>

                <p className="text-xs sm:text-sm text-[#2A0A0D]/80 font-sans leading-relaxed">
                  {category.description}
                </p>

                {/* Subservice List Badges */}
                {labels.length > 0 && (
                  <div className="pt-2">
                    <h4 className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-sans font-semibold mb-3">
                      Available Treatments:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {labels.map((label, idx) => (
                        <span
                          key={idx}
                          className="px-3.5 py-1.5 rounded-full bg-[#FFF9F6] border border-[#C8A49F]/30 text-xs text-[#2A0A0D] font-sans"
                        >
                          {label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <Button href={`/services/${category.slug}`} variant="primary" size="md">
                    <span>Explore {category.name}</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>

                  <Button
                    href={`/book?category=${encodeURIComponent(category.name)}`}
                    variant="outline"
                    size="md"
                  >
                    <span>Book Mobile Appointment</span>
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

