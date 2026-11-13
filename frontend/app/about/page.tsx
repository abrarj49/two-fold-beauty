import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Award, Heart, Sparkles, CheckCircle2 } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "About Two Fold Beauty Salon | Licensed Home Beauty Dubai",
  description:
    "Learn about Two Fold Beauty Salon, Dubai's premier licensed mobile beauty service provider. Specializing in bespoke bridal artistry, couture hair, and restorative care.",
};

const values = [
  {
    icon: Award,
    title: "Excellence in Craft",
    desc: "Uncompromising artistry with premier international cosmetics from Paris, New York, and Milan.",
  },
  {
    icon: Heart,
    title: "Dedicated Passion",
    desc: "Genuine dedication to client comfort, individualized looks, and celebrating every woman's natural elegance.",
  },
  {
    icon: ShieldCheck,
    title: "Certified Hygiene",
    desc: "Licensed by Dubai's Department of Economic Development with strict single-use and sterilization protocols.",
  },
  {
    icon: Sparkles,
    title: "Mobile Convenience",
    desc: "A hotel-spa suite experience transported right to your private residence, penthouse, or venue.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 bg-[#FBF1EE]">
      {/* Editorial Headline Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-20 text-center">
        <SectionLabel text="Heritage & Vision" alignment="center" />
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-[#4D0E13] tracking-tight mt-4">
          The Two Fold <span className="italic">Story</span>
        </h1>
        <p className="max-w-2xl mx-auto text-xs sm:text-sm text-[#2A0A0D]/75 font-sans mt-6 leading-relaxed">
          Bringing luxury home beauty services to Dubai with unwavering commitment to discretion, hygiene, and couture precision.
        </p>
      </section>

      {/* Split Story Section: Photography & Narrative */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Photos (5 Cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border border-[#C8A49F]/30 photo-warm-grade">
              <Image
                src="/media/owner_rowda_sultan_portrait.webp"
                alt="Two Fold Beauty Founder & Artistry Director"
                fill
                priority
                className="object-cover"
              />
            </div>
            {/* Floating Inset Ambiance Photo */}
            <div className="absolute -bottom-8 -right-6 w-44 sm:w-56 aspect-square rounded-2xl overflow-hidden shadow-xl border-2 border-[#FFF9F6] hidden sm:block">
              <Image
                src="/media/salon_ambiance_interior_shot.webp"
                alt="Two Fold Salon Ambiance"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Narrative Paragraphs (7 Cols) */}
          <div className="lg:col-span-7 space-y-6 lg:pl-6">
            <SectionLabel text="Our Promise" alignment="left" />
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#4D0E13] leading-snug">
              Every Woman’s Beauty Deserves an Unhurried Stage
            </h2>

            <div className="space-y-4 text-xs sm:text-sm text-[#2A0A0D]/80 font-sans leading-relaxed font-light">
              <p>
                Two Fold Beauty Salon was founded with a refined vision: to elevate mobile beauty into an authentic high-touch ritual. Based in Dubai, we specialize in creating unforgettable looks for weddings, galas, milestones, and daily restorative wellness.
              </p>
              <p>
                Our master artisans combine centuries-old Middle Eastern henna and braiding traditions with modern red-carpet makeup techniques. Using only authentic international products and sterile single-use applicators, we ensure complete peace of mind.
              </p>
              <p>
                Fully licensed and certified by the Dubai Department of Economic Development, Two Fold operates 7 days a week with flexible morning hours for brides and international travelers.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 text-xs font-sans text-[#4D0E13] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#B88A6A]" />
                <span>DED Licensed Entity</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-sans text-[#4D0E13] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#B88A6A]" />
                <span>Mobile Across Dubai</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-sans text-[#4D0E13] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#B88A6A]" />
                <span>Strict Hygiene Codes</span>
              </div>
            </div>

            <div className="pt-6">
              <Button href="/book" variant="primary" size="md">
                <span>Experience Two Fold</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values Grid */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-20 bg-[#FFF9F6] rounded-3xl border border-[#C8A49F]/20 mb-20">
        <div className="text-center max-w-xl mx-auto mb-16">
          <SectionLabel text="Pillars of Integrity" alignment="center" />
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#4D0E13]">
            What Defines Us
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <div
              key={i}
              className="text-center p-6 rounded-2xl bg-[#FBF1EE] border border-[#C8A49F]/20 space-y-3"
            >
              <div className="w-12 h-12 rounded-full bg-[#4D0E13] text-[#FFF9F6] flex items-center justify-center mx-auto shadow-sm">
                <v.icon className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-medium text-[#4D0E13]">
                {v.title}
              </h3>
              <p className="text-xs text-[#2A0A0D]/75 font-sans leading-relaxed font-light">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

