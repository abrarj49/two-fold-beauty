import HomeHero from "@/components/home/HomeHero";
import HomeAbout from "@/components/home/HomeAbout";
import HomeServicesList from "@/components/home/HomeServicesList";
import HomeStory from "@/components/home/HomeStory";
import HomeValuesMarquee from "@/components/home/HomeValuesMarquee";
import HomeWhyUs from "@/components/home/HomeWhyUs";
import PackagesTeaser from "@/components/home/PackagesTeaser";
import HomeOfferBanner from "@/components/home/HomeOfferBanner";
import HomeVideoSection from "@/components/home/HomeVideoSection";
import HomeBeforeAfter from "@/components/home/HomeBeforeAfter";
import HomeTestimonials from "@/components/home/HomeTestimonials";
import HomeCtaStrip from "@/components/home/HomeCtaStrip";
import HomeFaq from "@/components/home/HomeFaq";
import HomeBlogTeaser from "@/components/home/HomeBlogTeaser";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-[var(--bg)]">
      {/* 1. Announcement ticker (mounted in RootLayout) */}
      {/* 2. Header (mounted in RootLayout) */}

      {/* 3. Hero (~100svh): Editable MediaBackground, Giant Script, Style Ticker */}
      <HomeHero />

      {/* 4. Intro/About: Overlapping Stacked Arch & Leaf Images + 12+ Years Badge */}
      <HomeAbout />

      {/* 5. Services: Hover-Swap List with Live Photo Crossfade */}
      <HomeServicesList />

      {/* 6. Story Section (Plum/Primary Band): Arch & Leaf Images + Script "story" + Stats */}
      <HomeStory />

      {/* 7. Values Marquee Band (Siella Reference) */}
      <HomeValuesMarquee />

      {/* 8. Why Choose Us: ✦ Checklist + Stats + Founder Quote Card */}
      <HomeWhyUs />

      {/* 9. Curated Beauty Packages (Bespoke Bundles with 4px card radius, zero borders, zero 3D) */}
      <PackagesTeaser />

      {/* 10. Voucher/Offer Banner: Subject Left, Ghost Script Right + Filled Pill CTA */}
      <HomeOfferBanner />

      {/* 11. Watch The Experience: Video Section with Sound & Play Controls */}
      <HomeVideoSection />

      {/* 12. Before / After Interactive Comparison Slider (Reference #4) */}
      <HomeBeforeAfter />

      {/* 13. Testimonials Carousel: Portrait Photo + Quote */}
      <HomeTestimonials />

      {/* 14. CTA + Marquee Photo Strip: Book Callout with Continuous Salon Photos */}
      <HomeCtaStrip />

      {/* 15. FAQ Accordion + Concierge Person Card */}
      <HomeFaq />

      {/* 16. Stories (Blog) Teaser: Asymmetrical Editorial Guides */}
      <HomeBlogTeaser />

      {/* Footer with Giant Script Overlap (mounted in RootLayout) */}
    </div>
  );
}
