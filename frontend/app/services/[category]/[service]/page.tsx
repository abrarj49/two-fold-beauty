import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Check, Clock, ShieldCheck, ArrowRight, MessageCircle, ChevronDown } from "lucide-react";
import {
  getApiServices,
  getApiServiceBySlug,
  getApiCategoryBySlug,
} from "@/lib/api";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import { ServiceJsonLd } from "@/components/seo/JsonLd";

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

  // Primary image
  const displayImage =
    service.images && service.images.length > 0
      ? `/${service.images[0]}`
      : `/${category.heroImage}`;

  return (
    <div className="pt-32 pb-24 bg-[#FBF1EE]">
      <ServiceJsonLd
        name={service.name}
        description={service.shortDescription || service.name}
        category={category.name}
        price={service.priceFrom}
        image={`https://twofoldbeauty.ae${displayImage}`}
        url={`https://twofoldbeauty.ae/services/${category.slug}/${service.slug}`}
      />

      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-8 text-xs font-sans text-[#2A0A0D]/60 flex items-center gap-2">
        <Link href="/" className="hover:text-[#4D0E13]">
          Home
        </Link>
        <span>/</span>
        <Link href="/services" className="hover:text-[#4D0E13]">
          Services
        </Link>
        <span>/</span>
        <Link href={`/services/${category.slug}`} className="hover:text-[#4D0E13]">
          {category.name}
        </Link>
        <span>/</span>
        <span className="text-[#4D0E13] font-medium">{service.name}</span>
      </div>

      {/* Main Split Layout: Left Sticky Image / Gallery, Right Detail Specification */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Sticky Gallery Photo (5 cols) */}
          <div className="lg:col-span-6 lg:sticky lg:top-32 space-y-4">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-[#C8A49F]/30 photo-warm-grade">
              <Image
                src={displayImage}
                alt={service.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute top-4 left-4 bg-[#FFF9F6]/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-[#C8A49F]/40 text-[10px] uppercase tracking-widest font-sans font-semibold text-[#4D0E13]">
                {category.name}
              </div>
            </div>

            {/* Additional gallery thumbnails if any */}
            {service.images && service.images.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {service.images.slice(1).map((img, i) => (
                  <div
                    key={i}
                    className="relative aspect-square rounded-xl overflow-hidden border border-[#C8A49F]/30"
                  >
                    <Image src={`/${img}`} alt={`${service.name} ${i}`} fill className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Service Description & Booking Specification (6 cols) */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <SectionLabel text="Service Specification" alignment="left" />
              <h1 className="font-serif text-3xl sm:text-5xl font-light text-[#4D0E13] tracking-tight leading-tight mt-2">
                {service.name}
              </h1>

              {/* Price & Duration Bar */}
              <div className="mt-6 p-6 rounded-2xl bg-[#FFF9F6] border border-[#C8A49F]/30 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#C8A49F] font-sans block">
                    Investment
                  </span>
                  <span className="font-serif text-3xl font-light text-[#4D0E13]">
                    {service.priceFrom ? `AED ${service.priceFrom}` : "Upon Request"}
                    {service.priceTo ? ` – ${service.priceTo}` : ""}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#2A0A0D]/70 font-sans">
                  <Clock className="w-4 h-4 text-[#C8A49F]" />
                  <span>Mobile Care in Dubai</span>
                </div>
              </div>
            </div>

            {/* Description Paragraph */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-medium text-[#4D0E13]">
                About the Treatment
              </h3>
              <p className="text-xs sm:text-sm text-[#2A0A0D]/80 font-sans leading-relaxed font-light">
                {service.description}
              </p>
            </div>

            {/* What's Included Checklist */}
            {service.features && service.features.length > 0 && (
              <div className="space-y-4">
                <h3 className="font-serif text-xl font-medium text-[#4D0E13]">
                  What Is Included
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-[#2A0A0D]/85 font-sans bg-[#FFF9F6] p-3 rounded-xl border border-[#C8A49F]/20"
                    >
                      <Check className="w-4 h-4 text-[#4D0E13] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Hygiene & Mobile Safety Protocols */}
            <div className="p-6 rounded-2xl bg-[#F5E3DE] border border-[#C8A49F]/30 space-y-2">
              <div className="flex items-center gap-2 text-[#4D0E13] font-serif text-base font-medium">
                <ShieldCheck className="w-5 h-5 text-[#B88A6A]" />
                <span>The Two Fold Quality Standard</span>
              </div>
              <p className="text-xs text-[#2A0A0D]/75 font-sans leading-relaxed">
                Hospital-grade sanitized brushes, single-use disposables where applicable, and authentic international cosmetic brands.
              </p>
            </div>

            {/* Booking Actions */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <Button
                href={`/book?service=${encodeURIComponent(service.name)}`}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <span>Reserve Appointment</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>

              <Button
                href={`https://wa.me/971505088827?text=${encodeURIComponent(
                  `Hello Two Fold Beauty, I would like to inquire about ${service.name}.`
                )}`}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                <span>Inquire on WhatsApp</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services Recommendation */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 sm:px-8 pt-16 border-t border-[#C8A49F]/20">
          <SectionLabel text="Complementary Rituals" alignment="left" />
          <h2 className="font-serif text-3xl font-light text-[#4D0E13] mb-8">
            You May Also Enjoy
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${category.slug}/${item.slug}`}
                className="group p-6 rounded-2xl bg-[#FFF9F6] border border-[#C8A49F]/25 hover:border-[#4D0E13]/30 transition-all"
              >
                <h3 className="font-serif text-xl font-normal text-[#2A0A0D] group-hover:text-[#4D0E13] transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-[#2A0A0D]/70 font-sans mt-2 line-clamp-2">
                  {item.shortDescription}
                </p>
                <div className="mt-4 flex items-center justify-between text-xs font-sans">
                  <span className="font-semibold text-[#4D0E13]">
                    {item.priceFrom ? `From AED ${item.priceFrom}` : "Custom Quote"}
                  </span>
                  <span className="text-[#C8A49F] group-hover:translate-x-1 transition-transform">
                    View Details →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Sticky Mobile Book Bar at bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#FFF9F6]/95 backdrop-blur-md border-t border-[#C8A49F]/30 p-4 lg:hidden flex items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-[#C8A49F] font-sans block">
            Investment
          </span>
          <span className="font-serif text-lg font-medium text-[#4D0E13]">
            {service.priceFrom ? `AED ${service.priceFrom}` : "Custom"}
          </span>
        </div>
        <Button
          href={`/book?service=${encodeURIComponent(service.name)}`}
          variant="primary"
          size="sm"
          className="shrink-0"
        >
          <span>Book Now</span>
        </Button>
      </div>
    </div>
  );
}

