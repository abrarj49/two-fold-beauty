import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Tag, Sparkles, Check } from "lucide-react";
import { getApiCategories, getApiCategoryBySlug, getApiServices } from "@/lib/api";
import { toMediaUrl } from "@/lib/media";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  const categories = await getApiCategories();
  return categories.map((cat) => ({
    category: cat.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { category: slug } = await params;
  const category = await getApiCategoryBySlug(slug);
  if (!category) return {};

  return {
    title: `${category.name} | Two Fold Beauty Salon Dubai`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = await getApiCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const services = await getApiServices(category.slug);
  const allCategories = await getApiCategories();

  const heroImageSrc = toMediaUrl(
    category.heroImage,
    "/media/luxury_bridal_makeup_application_hero.webp"
  );

  return (
    <div className="pt-28 pb-24 bg-[var(--bg)] min-h-screen text-[var(--ink)]">
      {/* Category Hero Section */}
      <section className="max-w-[var(--max-w)] mx-auto px-6 sm:px-10 mb-16 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Category Overview */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-soft)] text-[10px] uppercase tracking-[0.26em] text-[var(--primary)] font-sans font-semibold">
              <Sparkles className="w-3 h-3 text-[var(--accent)]" />
              <span>ATELIER DISCIPLINE</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-[var(--primary)] tracking-tight leading-[1.08]">
              {category.name}
            </h1>

            <p className="text-sm sm:text-base text-[var(--ink-soft)] font-sans leading-relaxed font-light max-w-xl">
              {category.description}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-xs text-[var(--primary)] font-sans font-medium pt-2">
              <span className="flex items-center gap-2 px-3.5 py-1.5 rounded-[4px] bg-[var(--surface)] shadow-sm">
                <Tag className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>{category.priceRange}</span>
              </span>
              <span className="flex items-center gap-2 px-3.5 py-1.5 rounded-[4px] bg-[var(--surface)] shadow-sm">
                <Clock className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>Available 7 Days Across Dubai</span>
              </span>
            </div>
          </div>

          {/* Right: Category Hero Photo (4px radius, NO BORDER) */}
          <div className="lg:col-span-5 relative aspect-[4/3] sm:aspect-[16/11] rounded-[4px] overflow-hidden shadow-2xl bg-[var(--surface)] border-0">
            <Image
              src={heroImageSrc}
              alt={category.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 550px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary)]/30 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Sticky Categories Quick Nav (Tonal strip, 4px pills) */}
      <div className="sticky top-20 z-30 bg-[var(--surface)]/90 backdrop-blur-md py-3.5 mb-16 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border-0 overflow-x-auto">
        <div className="max-w-[var(--max-w)] mx-auto px-6 sm:px-10 flex items-center gap-2 w-max">
          <span className="text-[10px] uppercase tracking-widest text-[var(--accent)] font-sans font-semibold mr-2">
            DISCIPLINES:
          </span>
          {allCategories.map((cat) => {
            const isCurrent = cat.slug === category.slug;
            return (
              <Link
                key={cat.slug}
                href={`/services/${cat.slug}`}
                className={`px-4 py-2 rounded-full text-xs font-sans tracking-wide transition-all shrink-0 ${
                  isCurrent
                    ? "bg-[var(--primary)] text-[var(--primary-ink)] font-semibold shadow-sm"
                    : "bg-[var(--bg-soft)] text-[var(--ink)] hover:bg-[var(--accent)]/15"
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Services List (4px radius cards, NO BORDER, filled pill buttons) */}
      <section className="max-w-[var(--max-w)] mx-auto px-6 sm:px-10">
        <div className="flex items-center justify-between pb-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.28em] text-[var(--accent)] font-sans font-semibold block mb-1">
              CURATED MENU
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-light text-[var(--primary)]">
              Available {category.name} ({services.length})
            </h2>
          </div>
        </div>

        <div className="space-y-4">
          {services.map((svc) => (
            <div
              key={svc.slug}
              className="p-6 sm:p-8 rounded-[4px] bg-[var(--surface)] shadow-[0_4px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_35px_rgba(0,0,0,0.06)] transition-all grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border-0"
            >
              {/* Service Info (7 cols) */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-serif text-2xl sm:text-3xl font-light text-[var(--primary)]">
                    {svc.name}
                  </h3>
                  {svc.badge && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[var(--primary)] text-[var(--primary-ink)] text-[9px] uppercase tracking-widest font-sans font-semibold">
                      {svc.badge}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[var(--ink-soft)] font-sans leading-relaxed font-light max-w-xl">
                  {svc.shortDescription}
                </p>

                {svc.features && svc.features.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {svc.features.slice(0, 3).map((f, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 text-[10px] text-[var(--primary)] bg-[var(--bg-soft)] px-2.5 py-1 rounded-[4px] font-sans font-medium"
                      >
                        <Check className="w-3 h-3 text-[var(--accent)]" />
                        <span>{f}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Price & Action (5 cols) */}
              <div className="lg:col-span-5 flex flex-col sm:flex-row items-start sm:items-center justify-between lg:justify-end gap-5">
                <div className="text-left sm:text-right">
                  <span className="text-[9px] uppercase tracking-widest text-[var(--accent)] font-sans font-semibold block">
                    PRICE
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl font-light text-[var(--primary)]">
                    {svc.priceFrom ? `AED ${svc.priceFrom}` : "Custom Quote"}
                    {svc.priceTo ? ` – ${svc.priceTo}` : ""}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Link
                    href={`/services/${category.slug}/${svc.slug}`}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[var(--bg-soft)] text-[var(--primary)] text-xs uppercase tracking-wider font-semibold hover:bg-[var(--accent)]/20 transition-all"
                  >
                    <span>Details</span>
                  </Link>

                  <Link
                    href={`/book?service=${encodeURIComponent(svc.name)}`}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--primary)] text-[var(--primary-ink)] text-xs uppercase tracking-wider font-semibold hover:bg-[var(--primary-hover)] transition-all shadow-sm"
                  >
                    <span>Reserve</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
