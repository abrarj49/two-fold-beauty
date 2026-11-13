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

export const metadata: Metadata = {
  title: "Two Fold Beauty Salon | Luxury Home Beauty Services Dubai",
  description:
    "Luxury mobile beauty services delivered to your doorstep in Dubai: bridal & party makeup, elegant hair styling, intricate henna, manicures, pedicures, facials, and curated beauty packages.",
  keywords: [
    "beauty salon dubai",
    "home salon dubai",
    "bridal makeup dubai",
    "mobile beauty services dubai",
    "henna artist dubai",
    "hair styling dubai",
    "two fold beauty salon",
  ],
  icons: {
    icon: "/brand/favicon.svg",
    apple: "/brand/favicon.svg",
  },
  openGraph: {
    title: "Two Fold Beauty Salon | Luxury Home Beauty Services Dubai",
    description:
      "Luxury mobile beauty services delivered to your doorstep in Dubai. Bridal, Hair, Henna, Nails & Facials.",
    url: "https://twofoldbeauty.ae",
    siteName: "Two Fold Beauty Salon",
    locale: "en_AE",
    type: "website",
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
