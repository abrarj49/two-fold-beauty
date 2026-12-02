import type { Metadata } from "next";
import { playfair, jakarta, pinyon } from "@/lib/fonts";
import "@/app/globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";
import SmoothScroll from "@/components/motion/SmoothScroll";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import { BeautySalonJsonLd } from "@/components/seo/JsonLd";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://adored-rosybrown-lapwing-52.hostingersite.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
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
    icon: [
      { url: "/brand/favicon/favicon.ico", sizes: "any" },
      { url: "/brand/favicon/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/brand/app-icons/apple-touch-icon.png",
    shortcut: "/brand/favicon/favicon.ico",
  },
  manifest: "/site.webmanifest",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Two Fold Beauty Salon | Luxury Mobile Beauty Care Dubai",
    description:
      "Luxury mobile beauty services delivered to your doorstep in Dubai. Bridal, Hair, Henna, Nails & Facials with complimentary trial sessions.",
    url: SITE_URL,
    siteName: "Two Fold Beauty Salon",
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "/brand/app-icons/og-image-1200x630.png",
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
    images: ["/brand/app-icons/og-image-1200x630.png"],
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
      data-theme="pink"
      className={`${playfair.variable} ${jakarta.variable} ${pinyon.variable} antialiased`}
    >
      <head>
        <BeautySalonJsonLd />
      </head>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--ink)] selection:bg-[var(--accent)] selection:text-[var(--primary)] font-body">
        {/* Scroll Progress indicator */}
        <ScrollProgress />

        {/* Global Layout with Lenis Luxury Smooth Momentum Scroll */}
        <SmoothScroll>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
        </SmoothScroll>

        {/* Global Floating WhatsApp Concierge Button */}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
