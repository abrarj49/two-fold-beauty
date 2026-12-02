import { getApiCategories, getApiServices } from "@/lib/api";
import PageHero from "@/components/media/PageHero";
import ServicesHorizontalExperience, {
  ServiceDisciplineCard,
} from "@/components/services/ServicesHorizontalExperience";
import HomeCtaStrip from "@/components/home/HomeCtaStrip";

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

  const disciplines: ServiceDisciplineCard[] = categories.map((category) => {
    const services = allServices.filter((s) => s.categorySlug === category.slug);
    const labels =
      category.serviceLabels && category.serviceLabels.length > 0
        ? category.serviceLabels
        : services.map((s) => s.name);

    return {
      slug: category.slug,
      name: category.name,
      tagline: category.tagline,
      description: category.description,
      heroImage: category.heroImage,
      priceRange: category.priceRange,
      labels,
      serviceCount: services.length,
    };
  });

  return (
    <div className="bg-[#FFF9F6] min-h-screen text-[#200508]">
      {/* ─── 1. Luxury Full-Bleed PageHero Header ─── */}
      <PageHero
        media="/media/glamorous_bridal_makeup_portfolio.webp"
        scriptTitle="Atelier Repertoire"
        subtitle="PRIVATE MOBILE ATELIER · DUBAI"
        statement="Explore our complete repertoire of private at-home beauty rituals across Dubai — bridal couture makeup, red-carpet hairstyling, organic dark-stain henna, Russian manicures, and bespoke skincare."
      />

      {/* ─── 2. Signature Vertical-Scroll → Horizontal Editorial Showcase ─── */}
      <ServicesHorizontalExperience disciplines={disciplines} />

      {/* ─── 2. Luxury Framed CTA Banner ─── */}
      {/* ─── 3. Luxury Framed CTA Banner ─── */}
      <HomeCtaStrip bgClass="bg-[#FFF9F6]" />
    </div>
  );
}
