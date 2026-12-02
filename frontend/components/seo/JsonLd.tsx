// JSON-LD Structured Data Schema Components for Rich Snippets

interface BeautySalonSchemaProps {
  name?: string;
  description?: string;
  url?: string;
  telephone?: string;
  priceRange?: string;
  image?: string;
}

const DEFAULT_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://adored-rosybrown-lapwing-52.hostingersite.com";

export function BeautySalonJsonLd({
  name = "Two Fold Beauty Salon",
  description = "Luxury mobile beauty and wellness services delivered directly to your home or hotel suite across Dubai: couture bridal makeup, hair styling, intricate Arabic henna, manicures, pedicures, and bespoke facial treatments.",
  url = DEFAULT_SITE_URL,
  telephone = "+971527605106",
  priceRange = "AED 120 - 3000",
  image = `${DEFAULT_SITE_URL}/media/hero_beauty_salon_woman_face.webp`,
}: BeautySalonSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name,
    alternateName: ["Two Fold Beauty", "Two Fold Salon Dubai", "TF Beauty"],
    description,
    url,
    telephone,
    priceRange,
    image,
    logo: `${DEFAULT_SITE_URL}/brand/logo-primary.svg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Al Meydan Rd, Nad Al Sheba 1",
      addressLocality: "Dubai",
      addressRegion: "Dubai",
      addressCountry: "AE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "25.1558",
      longitude: "55.3056",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "22:00",
      },
    ],
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Place", name: "Palm Jumeirah" },
      { "@type": "Place", name: "Downtown Dubai" },
      { "@type": "Place", name: "Dubai Marina" },
      { "@type": "Place", name: "Emirates Hills" },
      { "@type": "Place", name: "DIFC" },
      { "@type": "Place", name: "Arabian Ranches" },
      { "@type": "Place", name: "Jumeirah" },
      { "@type": "Place", name: "Dubai Hills Estate" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Luxury Beauty Treatments",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Bridal & Party Makeup",
        },
        {
          "@type": "OfferCatalog",
          name: "Hair Styling & Couture Updos",
        },
        {
          "@type": "OfferCatalog",
          name: "Intricate Arabic Henna Artistry",
        },
        {
          "@type": "OfferCatalog",
          name: "Russian Gel Manicure & Spa Pedicure",
        },
        {
          "@type": "OfferCatalog",
          name: "Deep Hydration Facial Glow",
        },
      ],
    },
    sameAs: [
      "https://www.instagram.com/hajraw",
      "https://wa.me/971527605106",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceJsonLd({
  name,
  description,
  category,
  price,
  currency = "AED",
  image,
  url,
}: {
  name: string;
  description: string;
  category?: string;
  price?: number | null;
  currency?: string;
  image?: string;
  url?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: category || "Beauty Treatment",
    name,
    description,
    provider: {
      "@type": "BeautySalon",
      name: "Two Fold Beauty Salon",
      url: DEFAULT_SITE_URL,
      telephone: "+971527605106",
    },
    areaServed: {
      "@type": "City",
      name: "Dubai",
    },
    ...(price && {
      offers: {
        "@type": "Offer",
        price: String(price),
        priceCurrency: currency,
        availability: "https://schema.org/InStock",
      },
    }),
    ...(image && { image }),
    ...(url && { url }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQJsonLd({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
