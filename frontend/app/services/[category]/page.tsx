import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Tag, Sparkles } from "lucide-react";
import { getApiCategories, getApiCategoryBySlug, getApiServices } from "@/lib/api";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";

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

  return (
    <div className="pt-32 pb-24 bg-[#FBF1EE]">
      {/* Category Hero Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <SectionLabel text="Service Discipline" alignment="left" />
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-[#4D0E13] tracking-tight leading-tight">
              {category.name}
            </h1>
            <p className="text-sm sm:text-base text-[#2A0A0D]/80 font-sans leading-relaxed max-w-xl">
              {category.description}
            </p>
            <div className="flex items-center gap-6 text-xs text-[#4D0E13] font-sans font-medium">
              <span className="flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-[#C8A49F]" />
                {category.priceRange}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8A49F]" />
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#C8A49F]" />
                Available 7 Days
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 relative aspect-[4/3] sm:aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border border-[#C8A49F]/30 photo-warm-grade">
            <Image
              src={`/${category.heroImage}`}
              alt={category.name}
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Sticky Categories Quick Nav */}
      <div className="sticky top-20 z-30 bg-[#FFF9F6]/90 backdrop-blur-md border-y border-[#C8A49F]/20 py-3 mb-16 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center gap-3 w-max">
          <span className="text-[11px] uppercase tracking-wider text-[#C8A49F] font-sans mr-2">
            Categories:
          </span>
          {allCategories.map((cat) => {
            const isCurrent = cat.slug === category.slug;
            return (
              <Link
                key={cat.slug}
                href={`/services/${cat.slug}`}
                className={`px-4 py-1.5 rounded-full text-xs font-sans tracking-wide transition-colors shrink-0 ${
                  isCurrent
                    ? "bg-[#4D0E13] text-[#FFF9F6] font-semibold"
                    : "bg-[#FBF1EE] text-[#2A0A0D] hover:bg-[#C8A49F]/20"
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Services Typographic List & Cards */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#4D0E13] mb-8">
          Available {category.name} Treatments ({services.length})
        </h2>

        <div className="divide-y divide-[#C8A49F]/20 border-y border-[#C8A49F]/20">
          {services.map((svc) => (
            <div
              key={svc.slug}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center group hover:bg-[#FFF9F6]/50 transition-colors p-4 rounded-xl"
            >
              {/* Service Info (7 cols) */}
              <div className="lg:col-span-7 space-y-2">
                <div className="flex items-center gap-3">
                  <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#2A0A0D] group-hover:text-[#4D0E13] transition-colors">
                    {svc.name}
                  </h3>
                  {svc.badge && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#4D0E13] text-[#FFF9F6] text-[10px] uppercase tracking-widest font-sans font-semibold">
                      {svc.badge}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[#2A0A0D]/75 font-sans leading-relaxed max-w-xl">
                  {svc.shortDescription}
                </p>

                {svc.features && svc.features.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {svc.features.slice(0, 3).map((f, i) => (
                      <span
                        key={i}
                        className="text-[11px] text-[#4D0E13]/80 bg-[#C8A49F]/15 px-2.5 py-0.5 rounded-md font-sans"
                      >
                        ✓ {f}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Price & Action (5 cols) */}
              <div className="lg:col-span-5 flex flex-col sm:flex-row items-start sm:items-center justify-between lg:justify-end gap-4">
                <div className="text-left sm:text-right">
                  <span className="text-[10px] uppercase tracking-widest text-[#C8A49F] font-sans block">
                    Investment
                  </span>
                  <span className="font-serif text-2xl font-light text-[#4D0E13]">
                    {svc.priceFrom ? `AED ${svc.priceFrom}` : "Custom Quote"}
                    {svc.priceTo ? ` – ${svc.priceTo}` : ""}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    href={`/services/${category.slug}/${svc.slug}`}
                    variant="outline"
                    size="sm"
                  >
                    <span>Details</span>
                  </Button>

                  <Button
                    href={`/book?service=${encodeURIComponent(svc.name)}`}
                    variant="primary"
                    size="sm"
                  >
                    <span>Reserve</span>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

