"use client";

import Image from "next/image";
import Link from "next/link";
import { IconArrowRight } from "@/components/icons/SalonIcons";
import { MotionReveal, StaggerContainer, StaggerItem } from "@/components/motion/MotionReveal";

interface BlogPost {
  title: string;
  tag: string;
  readTime: string;
  image: string;
  slug: string;
}

const posts: BlogPost[] = [
  {
    title: "The 2026 Bridal Makeup Blueprint: Parisian Radiance & Middle Eastern Glamour",
    tag: "BRIDAL TRENDS",
    readTime: "05 Min Read",
    image: "/media/luxury_bridal_makeup_application_hero.webp",
    slug: "bridal-makeup-trends-2026",
  },
  {
    title: "How to Achieve Maximum Henna Stain Depth for Wedding Ceremonies",
    tag: "HENNA CARE",
    readTime: "04 Min Read",
    image: "/media/intricate_arabic_henna_design.webp",
    slug: "henna-stain-care-guide",
  },
  {
    title: "Hollywood Waves vs. Textured Updos: Choosing Your Signature Evening Hair",
    tag: "HAIR ARCHITECTURE",
    readTime: "06 Min Read",
    image: "/media/bridal_hair_styling_updo.webp",
    slug: "hollywood-waves-vs-updos",
  },
];

export default function HomeBlogTeaser() {
  return (
    <section className="relative py-14 sm:py-18 px-6 sm:px-10 bg-[var(--bg-soft)] overflow-hidden">
      {/* ─── Arabic Makeup Pattern Background Overlay ─── */}
      

      <div className="relative z-10 max-w-[var(--max-w)] mx-auto space-y-12">
        {/* Header */}
        <MotionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[var(--ink-soft)]/15 pb-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] font-sans font-semibold block mb-2">
              ATELIER JOURNAL
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[var(--primary)] tracking-tight">
              Glamour Tips & <span className="italic font-normal">Beauty Guides</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-sans text-[var(--primary)] font-semibold hover:translate-x-1 transition-transform"
          >
            <span>Explore All Stories</span>
            <IconArrowRight size={14} className="text-[var(--accent)]" />
          </Link>
        </MotionReveal>

        {/* ─── Editorial Posts List (Asymmetric Layout, NOT Generic 3-Card Grid) ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Featured Large Post (7 cols) */}
          <MotionReveal direction="left" className="lg:col-span-7">
            <Link
              href={`/blog/${posts[0].slug}`}
              className="group block space-y-4"
            >
              <div className="img-zoom-parent relative aspect-[16/10] rounded-[4px] overflow-hidden bg-[var(--surface)] shadow-md">
                <Image
                  src={posts[0].image}
                  alt={posts[0].title}
                  fill
                  sizes="650px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-wider font-sans font-semibold">
                <span className="text-[var(--accent)]">{posts[0].tag}</span>
                <span className="text-black font-medium">·</span>
                <span className="text-black font-medium">{posts[0].readTime}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[var(--primary)] group-hover:text-[var(--primary-hover)] transition-colors leading-snug">
                {posts[0].title}
              </h3>
            </Link>
          </MotionReveal>

          {/* Secondary Stacked Posts (5 cols) */}
          <StaggerContainer staggerChildren={0.15} className="lg:col-span-5 space-y-8">
            {posts.slice(1).map((p, idx) => (
              <StaggerItem key={idx}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group flex gap-5 items-start"
                >
                  <div className="img-zoom-parent relative w-28 sm:w-36 aspect-[4/3] rounded-[4px] overflow-hidden bg-[var(--surface)] shrink-0 shadow-sm">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="160px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 text-[9px] uppercase tracking-wider font-sans font-semibold">
                      <span className="text-[var(--accent)]">{p.tag}</span>
                      <span className="text-black font-medium">·</span>
                      <span className="text-black font-medium">{p.readTime}</span>
                    </div>
                    <h4 className="font-serif text-base sm:text-lg font-normal text-[var(--primary)] group-hover:text-[var(--primary-hover)] transition-colors leading-snug">
                      {p.title}
                    </h4>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}

