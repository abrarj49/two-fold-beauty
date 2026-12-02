import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Check, Clock, ShieldCheck, ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import {
  getApiServices,
  getApiServiceBySlug,
  getApiCategoryBySlug,
} from "@/lib/api";
import { ServiceJsonLd } from "@/components/seo/JsonLd";
import { toMediaUrl } from "@/lib/media";

interface Props {
  params: Promise<{ category: string; service: string }>;
}

export async function generateStaticParams() {
  const services = await getApiServices();
  return services.map((s) => ({
    category: s.categorySlug,
    service: s.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { category: catSlug, service: svcSlug } = await params;
  const service = await getApiServiceBySlug(catSlug, svcSlug);
  if (!service) return {};

  return {
    title: `${service.name} | Two Fold Beauty Salon Dubai`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { category: catSlug, service: svcSlug } = await params;
  const [service, category, catServices] = await Promise.all([
    getApiServiceBySlug(catSlug, svcSlug),
    getApiCategoryBySlug(catSlug),
    getApiServices(catSlug),
  ]);

  if (!service || !category) {
    notFound();
  }

  const related = catServices
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  // Normalize media URL
  const rawImage =
    service.images && service.images.length > 0
      ? service.images[0]
      : category.heroImage;
  const displayImage = toMediaUrl(
    rawImage,
    "/media/luxury_bridal_makeup_application_hero.webp"
  );

  return (
    <div className="pt-28 pb-24 bg-[var(--bg)] min-h-screen text-[var(--ink)]">
      <ServiceJsonLd
        name={service.name}
        description={service.shortDescription || service.name}
        category={category.name}
        price={service.priceFrom || 0}
        image={`https://twofoldbeauty.ae${displayImage}`}
        url={`https://twofoldbeauty.ae/services/${category.slug}/${service.slug}`}
      />

      {/* Breadcrumb Navigation */}
      <div className="max-w-[var(--max-w)] mx-auto px-6 sm:px-10 mb-8 pt-4 text-xs font-sans text-black font-medium flex items-center gap-2">
        <Link href="/" className="hover:text-[var(--primary)] transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/services" className="hover:text-[var(--primary)] transition-colors">
          Services
        </Link>
        <span>/</span>
        <Link
          href={`/services/${category.slug}`}
          className="hover:text-[var(--primary)] transition-colors"
        >
          {category.name}
        </Link>
        <span>/</span>
        <span className="text-[var(--primary)] font-medium">{service.name}</span>
      </div>

      {/* Main Split Layout: Left Image / Gallery, Right Detail Specification */}
      <section className="max-w-[var(--max-w)] mx-auto px-6 sm:px-10 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Sticky Gallery Photo (5 cols, 4px radius, NO BORDER) */}
          <div className="lg:col-span-6 lg:sticky lg:top-32 space-y-4">
            <div className="relative aspect-[4/5] rounded-[4px] overflow-hidden shadow-2xl bg-[var(--surface)] border-0">
              <Image
                src={displayImage}
                alt={service.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute top-4 left-4 bg-[var(--surface)]/90 backdrop-blur-sm px-3.5 py-1.5 rounded-[4px] text-[10px] uppercase tracking-widest font-sans font-semibold text-[var(--primary)] shadow-sm">
                {category.name}
              </div>
            </div>

            {/* Additional gallery thumbnails if any */}
            {service.images && service.images.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {service.images.slice(1).map((img, i) => (
                  <div
                    key={i}
                    className="relative aspect-square rounded-[4px] overflow-hidden shadow-sm bg-[var(--surface)] border-0"
                  >
                    <Image
                      src={toMediaUrl(img)}
                      alt={`${service.name} ${i}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Service Description & Booking Specification (6 cols) */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-soft)] text-[10px] uppercase tracking-[0.26em] text-[var(--primary)] font-sans font-semibold mb-3">
                <Sparkles className="w-3 h-3 text-[var(--accent)]" />
                <span>SERVICE SPECIFICATION</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl font-light text-[var(--primary)] tracking-tight leading-tight">
                {service.name}
              </h1>

              {/* Price & Duration Bar (4px radius, NO BORDER) */}
              <div className="mt-6 p-6 rounded-[4px] bg-[var(--surface)] shadow-sm flex flex-wrap items-center justify-between gap-4 border-0">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[var(--accent)] font-sans font-semibold block">
                    PRICE
                  </span>
                  <span className="font-serif text-3xl font-light text-[var(--primary)]">
                    {service.priceFrom ? `AED ${service.priceFrom}` : "Upon Request"}
                    {service.priceTo ? ` – ${service.priceTo}` : ""}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-black font-medium font-sans">
                  <Clock className="w-4 h-4 text-[var(--accent)]" />
                  <span>Private Mobile Care in Dubai</span>
                </div>
              </div>
            </div>

            {/* Description Paragraph */}
            <div className="space-y-3">
              <h3 className="font-serif text-xl font-medium text-[var(--primary)]">
                About the Treatment
              </h3>
              <p className="text-xs sm:text-sm text-black font-medium font-sans leading-relaxed font-light">
                {service.description}
              </p>
            </div>

            {/* What's Included Checklist (4px radius, NO BORDER) */}
            {service.features && service.features.length > 0 && (
              <div className="space-y-4">
                <h3 className="font-serif text-xl font-medium text-[var(--primary)]">
                  What Is Included
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-[var(--ink)] font-sans bg-[var(--surface)] p-3.5 rounded-[4px] shadow-sm border-0"
                    >
                      <Check className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Hygiene & Mobile Safety Protocols (4px radius, NO BORDER) */}
            <div className="p-6 rounded-[4px] bg-[var(--bg-soft)] space-y-2 border-0">
              <div className="flex items-center gap-2 text-[var(--primary)] font-serif text-base font-medium">
                <ShieldCheck className="w-5 h-5 text-[var(--accent)]" />
                <span>The Two Fold Quality Standard</span>
              </div>
              <p className="text-xs text-black font-medium font-sans leading-relaxed font-light">
                Hospital-grade sanitized brushes, single-use disposables where applicable, and authentic international cosmetic formulations.
              </p>
            </div>

            {/* Booking Actions (Filled Pills, NO GHOST BUTTONS) */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <Link
                href={`/book?service=${encodeURIComponent(service.name)}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[var(--primary)] text-[var(--primary-ink)] text-xs uppercase tracking-widest font-semibold hover:bg-[var(--primary-hover)] transition-all shadow-sm"
              >
                <span>Reserve Appointment</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>

              <Link
                href={`https://wa.me/971527605106?text=${encodeURIComponent(
                  `Hello Two Fold Beauty, I would like to inquire about ${service.name}.`
                )}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[var(--bg-soft)] text-[var(--primary)] text-xs uppercase tracking-widest font-semibold hover:bg-[var(--accent)]/20 transition-all"
              >
                <MessageCircle className="w-4 h-4 mr-1 text-[var(--accent)]" />
                <span>Inquire on WhatsApp</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services Recommendation */}
      {related.length > 0 && (
        <section className="max-w-[var(--max-w)] mx-auto px-6 sm:px-10 pt-16">
          <div className="mb-8">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[var(--accent)] font-sans font-semibold block mb-1">
              COMPLEMENTARY RITUALS
            </span>
            <h2 className="font-serif text-3xl font-light text-[var(--primary)]">
              You May Also Enjoy
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${category.slug}/${item.slug}`}
                className="group p-6 rounded-[4px] bg-[var(--surface)] shadow-sm hover:shadow-md transition-all border-0 block"
              >
                <h3 className="font-serif text-xl font-normal text-[var(--primary)] transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-black font-medium font-sans mt-2 line-clamp-2 font-light">
                  {item.shortDescription}
                </p>
                <div className="mt-4 flex items-center justify-between text-xs font-sans pt-2">
                  <span className="font-semibold text-[var(--primary)]">
                    {item.priceFrom ? `From AED ${item.priceFrom}` : "Custom Quote"}
                  </span>
                  <span className="text-[var(--accent)] group-hover:translate-x-1 transition-transform flex items-center gap-1 font-semibold">
                    <span>View</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Sticky Mobile Book Bar at bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[var(--surface)]/95 backdrop-blur-md p-4 lg:hidden flex items-center justify-between gap-4 shadow-lg border-0">
        <div>
          <span className="text-[9px] uppercase tracking-wider text-[var(--accent)] font-sans font-semibold block">
            PRICE
          </span>
          <span className="font-serif text-lg font-medium text-[var(--primary)]">
            {service.priceFrom ? `AED ${service.priceFrom}` : "Custom"}
          </span>
        </div>
        <Link
          href={`/book?service=${encodeURIComponent(service.name)}`}
          className="px-6 py-2.5 rounded-full bg-[var(--primary)] text-[var(--primary-ink)] text-xs uppercase tracking-wider font-semibold shadow-sm shrink-0"
        >
          <span>Book Now</span>
        </Link>
      </div>
    </div>
  );
}
