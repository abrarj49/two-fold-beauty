import type { Metadata } from "next";
import { cormorant, manrope, pinyon } from "@/lib/fonts";
import "@/app/globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/layout/Preloader";
import CustomCursor from "@/components/layout/CustomCursor";
import ScrollProgress from "@/components/layout/ScrollProgress";
import SmoothScroll from "@/components/layout/SmoothScroll";
import PageTransition from "@/components/layout/PageTransition";
import { BeautySalonJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL("https://twofoldbeauty.ae"),
  title: {
    default: "Two Fold Beauty Salon | Luxury Mobile Beauty Care Dubai",
    template: "%s | Two Fold Beauty Salon",
  },
  description:
    "Luxury mobile beauty services delivered to your doorstep in Dubai: bridal & party makeup, elegant hair styling, intricate henna, manicures, pedicures, facials, and curated beauty packages.",
  keywords: [
    "beauty salon dubai",
    "home salon dubai",
    "bridal makeup dubai",
    "mobile beauty services dubai",
    "henna artist dubai",
    "hair styling dubai",
    "home spa dubai",
    "two fold beauty salon",
  ],
  authors: [{ name: "Two Fold Beauty Salon" }],
  creator: "Two Fold Beauty Salon",
  publisher: "Two Fold Beauty Salon",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  icons: {
    icon: "/brand/favicon.svg",
    apple: "/brand/favicon.svg",
  },
  alternates: {
    canonical: "https://twofoldbeauty.ae",
  },
  openGraph: {
    title: "Two Fold Beauty Salon | Luxury Mobile Beauty Care Dubai",
    description:
      "Luxury mobile beauty services delivered to your doorstep in Dubai. Bridal, Hair, Henna, Nails & Facials with complimentary trial sessions.",
    url: "https://twofoldbeauty.ae",
    siteName: "Two Fold Beauty Salon",
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "/media/hero_beauty_salon_woman_face.webp",
        width: 1200,
        height: 630,
        alt: "Two Fold Beauty Salon Dubai Luxury Artistry",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Two Fold Beauty Salon | Luxury Mobile Beauty Care Dubai",
    description:
      "Bespoke mobile beauty care delivered to your residence or hotel suite across Dubai.",
    images: ["/media/hero_beauty_salon_woman_face.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${pinyon.variable} antialiased`}
    >
      <head>
        <BeautySalonJsonLd />
      </head>
      <body className="min-h-screen bg-[#FBF1EE] text-[#2A0A0D] selection:bg-[#C8A49F] selection:text-[#4D0E13]">
        {/* Subtle noise grain texture overlay */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Global UX enhancements */}
        <Preloader />
        <CustomCursor />
        <ScrollProgress />

        {/* Smooth scroll wrapper */}
        <SmoothScroll>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
