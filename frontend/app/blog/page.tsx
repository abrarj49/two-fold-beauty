"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Sparkles } from "lucide-react";
import { BLOG_POSTS, BlogPost } from "@/data/blogs";
import { IconWhatsApp } from "@/components/icons/SalonIcons";

const CATEGORIES = ["All", "Bridal", "Henna", "Hair", "Nails", "Skincare"] as const;

export default function BlogPage() {
  const [selectedCat, setSelectedCat] = useState<string>("All");

  const filteredPosts =
    selectedCat === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCat);

  const featured = BLOG_POSTS[0];

  return (
    <div className="bg-[#FFF9F6] min-h-screen text-[#200508]">

      {/* ─── 1. Editorial Header ─── */}
      <section className="relative pt-28 pb-14 px-6 sm:px-10 max-w-6xl mx-auto border-b border-[#942548]/10 text-center">
        <span className="text-[11px] uppercase tracking-[0.3em] text-[#942548] font-sans font-bold block mb-3">
          ATELIER JOURNAL & EDITORIAL
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#942548] tracking-tight leading-tight">
          Beauty Insights & <span className="italic font-normal">Bridal Heritage</span>
        </h1>
        <p className="text-sm sm:text-base text-black font-medium font-sans max-w-2xl mx-auto mt-4 leading-relaxed">
          Curated guides, bridal preparation timelines, and artistry secrets from Rowda Sultan and our master beauty team in Dubai.
          Curated guides, bridal preparation timelines, and artistry secrets from Farzana Waheed and our master beauty team in Dubai.
        </p>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-5 py-2 rounded-[4px] text-xs font-sans uppercase tracking-widest font-semibold transition-all ${selectedCat === cat
                ? "bg-[#942548] text-white shadow-md"
                : "bg-white text-black/70 hover:bg-[#FDE2E8] hover:text-[#942548]"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ─── 2. Featured Lead Article (Only when "All" is active) ─── */}
      {selectedCat === "All" && (
        <section className="py-12 px-6 sm:px-10 max-w-6xl mx-auto">
          <Link
            href={`/blog/${featured.slug}`}
            className="group block bg-white rounded-[4px] border-0 overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
              {/* Image (7 cols) */}
              <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-[16/11] overflow-hidden bg-black/5">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 700px"
                />
                <div className="absolute top-4 left-4 bg-[#942548] text-white text-[10px] font-sans uppercase tracking-wider font-bold px-3 py-1 rounded-[4px] flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#E8A9BA]" />
                  <span>Featured Editorial</span>
                </div>
              </div>

              {/* Text Meta (5 cols) */}
              <div className="lg:col-span-5 p-8 sm:p-12 space-y-4">
                <div className="flex items-center gap-3 text-xs uppercase tracking-wider font-sans font-semibold text-[#942548]">
                  <span>{featured.tag}</span>
                  <span className="text-black/30">·</span>
                  <span className="flex items-center gap-1 text-black/60">
                    <Clock className="w-3.5 h-3.5" />
                    {featured.readTime}
                  </span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#942548] leading-snug group-hover:text-[#68141b] transition-colors">
                  {featured.title}
                </h2>

                <p className="text-xs sm:text-sm text-black font-medium font-sans leading-relaxed">
                  {featured.excerpt}
                </p>

                <div className="pt-2 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#942548]/20">
                      <Image
                        src={featured.author.image}
                        alt={featured.author.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-serif font-bold text-[#942548] leading-tight">
                        {featured.author.name}
                      </p>
                      <p className="text-[10px] font-sans text-black/60">
                        {featured.author.role}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs uppercase tracking-widest font-sans font-bold text-[#942548] group-hover:translate-x-1 transition-transform">
                    Read Story
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* ─── 3. Editorial Articles Grid ─── */}
      <section className="py-8 pb-20 px-6 sm:px-10 max-w-6xl mx-auto">
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-[#942548]/10">
          <h2 className="font-serif text-2xl font-light text-[#942548]">
            {selectedCat === "All" ? "Latest Stories & Guides" : `${selectedCat} Journal`}
          </h2>
          <span className="text-xs font-sans uppercase tracking-widest text-black/60">
            {filteredPosts.length} {filteredPosts.length === 1 ? "Article" : "Articles"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col bg-white rounded-[4px] border-0 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black/5">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                />
                <span className="absolute top-3 left-3 bg-white/95 text-[#942548] text-[9px] uppercase tracking-wider font-sans font-bold px-2.5 py-1 rounded-[4px] shadow-xs">
                  {post.tag}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider font-sans text-black/60 font-medium">
                    <span>{post.publishDate}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#942548] group-hover:text-[#68141b] transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-xs text-black font-medium font-sans leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-black/5 flex items-center justify-between text-xs font-sans">
                  <span className="text-[11px] font-serif italic text-black/70">
                    By {post.author.name}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#942548] uppercase tracking-wider font-bold text-[10px] group-hover:translate-x-1 transition-transform">
                    Read <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── 4. Bottom Atelier CTA ─── */}
      <section className="relative py-20 px-6 sm:px-10 bg-[#942548] text-white text-center overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#E8A9BA] font-sans font-bold block">
            EXPERIENCE TWO FOLD IN YOUR HOME
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-white tracking-tight">
            Ready to Bring Our Artists <span className="italic font-normal">To Your Door</span>?
          </h2>
          <p className="text-sm sm:text-base text-white/90 font-medium font-sans leading-relaxed max-w-xl mx-auto">
            Book online in under 2 minutes or chat directly with our concierge desk to arrange bridal schedules, group beauty days, or VIP hotel bookings.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-[4px] border-0 bg-white text-[#942548] text-xs uppercase tracking-widest font-semibold hover:bg-[#FDE2E8] transition-all shadow-xl"
            >
              <span>Instant Online Booking</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/971527605106"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-[4px] border-0 bg-white/10 text-white text-xs uppercase tracking-widest font-semibold hover:bg-white/20 transition-all backdrop-blur-xs shadow-sm"
            >
              <IconWhatsApp size={16} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
