import HomeHero from "@/components/home/HomeHero";
import HomeAbout from "@/components/home/HomeAbout";
import HomeServicesList from "@/components/home/HomeServicesList";
import HomeStory from "@/components/home/HomeStory";
import PackagesTeaser from "@/components/home/PackagesTeaser";
import HomeVideoSection from "@/components/home/HomeVideoSection";
import HomeBeforeAfter from "@/components/home/HomeBeforeAfter";
import HomeTestimonials from "@/components/home/HomeTestimonials";
import HomeCtaStrip from "@/components/home/HomeCtaStrip";
import HomeFaq from "@/components/home/HomeFaq";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-[var(--bg)]">
      {/* 1. Hero (~100svh): Editable MediaBackground, Giant Script, Style Ticker */}
      <HomeHero />

      {/* 2. Intro/About: Overlapping Stacked Arch & Leaf Images */}
      <HomeAbout />

      {/* 3. Services: Hover-Swap List with Live Photo Crossfade */}
      <HomeServicesList />

      {/* 4. Story Section (Plum/Primary Band): Arch & Leaf Images + Script "story" + Stats */}
      <HomeStory />

      {/* 5. Curated Beauty Packages (Bespoke Bundles with 4px card radius, zero borders) */}
      <PackagesTeaser />

      {/* 6. Watch The Experience: Pink iPhone Portrait Mobile Reels */}
      <HomeVideoSection />

      {/* 7. Before / After Interactive Comparison Slider */}
      <HomeBeforeAfter />

      {/* 8. Testimonials Carousel: Center Card + Peek Left/Right Cards with Faded Edges */}
      <HomeTestimonials />

      {/* 9. Luxury Dark Pink Framed CTA Card (Directly Above FAQs) */}
      <HomeCtaStrip />

      {/* 10. FAQ Accordion (Centered + WhatsApp Direct Help) */}
      <HomeFaq />
    </div>
  );
}
