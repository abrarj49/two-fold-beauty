import HeroSection from "@/components/home/HeroSection";
import MarqueeBand from "@/components/ui/MarqueeBand";
import IntroStatement from "@/components/home/IntroStatement";
import CategoryPanels from "@/components/home/CategoryPanels";
import GiantServiceList from "@/components/home/GiantServiceList";
import FeaturedServices from "@/components/home/FeaturedServices";
import ReelsRail from "@/components/home/ReelsRail";
import ProcessSteps from "@/components/home/ProcessSteps";
import PackagesTeaser from "@/components/home/PackagesTeaser";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import AreasWhatsAppBand from "@/components/home/AreasWhatsAppBand";
import NewsletterBand from "@/components/home/NewsletterBand";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Full Viewport Hero */}
      <HeroSection />

      {/* 2. Infinite Marquee Strip */}
      <MarqueeBand variant="blush" />

      {/* 3. Scrub Word Reveal Statement */}
      <IntroStatement />

      {/* 4. Asymmetrical Category Panels */}
      <CategoryPanels />

      {/* 5. Giant Service List with Floating Preview */}
      <GiantServiceList />

      {/* 6. Featured / Popular Creations */}
      <FeaturedServices />

      {/* 7. Vertical Reels Rail Carousel */}
      <ReelsRail />

      {/* 8. The Ritual Process (01, 02, 03) */}
      <ProcessSteps />

      {/* 9. Curated Packages Teaser */}
      <PackagesTeaser />

      {/* 10. Client Testimonials */}
      <TestimonialsSection />

      {/* 11. Areas Served & WhatsApp CTA Band */}
      <AreasWhatsAppBand />

      {/* 12. Newsletter Band */}
      <NewsletterBand />
    </div>
  );
}
