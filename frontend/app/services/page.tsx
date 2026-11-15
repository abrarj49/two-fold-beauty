import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { getApiCategories, getApiServices } from "@/lib/api";
import { toMediaUrl } from "@/lib/media";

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
    <div className="pt-28 pb-24 bg-[var(--bg)] min-h-screen text-[var(--ink)]">
      {/* Hero Banner */}
      <section className="max-w-[var(--max-w)] mx-auto px-6 sm:px-10 mb-20 text-center pt-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-soft)] text-[10px] uppercase tracking-[0.26em] text-[var(--primary)] font-sans font-semibold mb-3">
          <Sparkles className="w-3 h-3 text-[var(--accent)]" />
          <span>REPERTOIRE OF CARE</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-[var(--primary)] tracking-tight">
          All Services, <span className="italic font-normal">In Your Space</span>
        </h1>
        <p className="max-w-2xl mx-auto text-xs sm:text-sm text-[var(--ink-soft)] font-sans mt-5 leading-relaxed font-light">
          Every appointment is tailored to your personal aesthetic, combining premier European formulations with unhurried attentiveness in your home, villa, or hotel suite.
        </p>
      </section>

      {/* Category Sections Grid */}
      <div className="max-w-[var(--max-w)] mx-auto px-6 sm:px-10 space-y-20">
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
              className={`p-8 sm:p-12 rounded-[4px] bg-[var(--surface)] shadow-[0_4px_30px_rgba(0,0,0,0.03)] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center border-0`}
            >
              {/* Category Image (5 cols, 4px radius, NO BORDER) */}
              <div
                className={`lg:col-span-5 relative aspect-[4/5] rounded-[4px] overflow-hidden shadow-xl bg-[var(--bg-soft)] border-0 ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <Image
                  src={toMediaUrl(
                    category.heroImage,
                    "/media/luxury_bridal_makeup_application_hero.webp"
                  )}
                  alt={category.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                {category.priceRange && (
                  <div className="absolute top-4 left-4 bg-[var(--surface)]/90 backdrop-blur-sm px-3.5 py-1.5 rounded-[4px] text-[10px] uppercase tracking-widest font-sans font-semibold text-[var(--primary)] shadow-sm">
                    {category.priceRange}
                  </div>
                )}
              </div>

              {/* Category Content & Subservices (7 cols) */}
              <div
                className={`lg:col-span-7 space-y-5 ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--accent)] font-sans font-semibold">
                    DISCIPLINE {index + 1 < 10 ? `0${index + 1}` : index + 1}
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-5xl font-light text-[var(--primary)] tracking-tight">
                  {category.name}
                </h2>

                <p className="text-xs sm:text-sm text-[var(--ink-soft)] font-sans leading-relaxed font-light">
                  {category.description}
                </p>

                {/* Subservice List Badges */}
                {labels.length > 0 && (
                  <div className="pt-2">
                    <h4 className="text-[10px] uppercase tracking-wider text-[var(--accent)] font-sans font-semibold mb-2.5">
                      Available Rituals:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {labels.map((label, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-[4px] bg-[var(--bg-soft)] text-xs text-[var(--primary)] font-sans font-medium"
                        >
                          {label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons (Solid filled pills, NO GHOST BUTTONS) */}
                <div className="pt-4 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/services/${category.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--primary)] text-[var(--primary-ink)] text-xs uppercase tracking-wider font-semibold hover:bg-[var(--primary-hover)] transition-all shadow-sm"
                  >
                    <span>Explore {category.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href={`/book?category=${encodeURIComponent(category.name)}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--bg-soft)] text-[var(--primary)] text-xs uppercase tracking-wider font-semibold hover:bg-[var(--accent)]/20 transition-all"
                  >
                    <span>Reserve Mobile Care</span>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
