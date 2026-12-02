import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Calendar, Quote, CheckCircle2 } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";
import { IconWhatsApp } from "@/components/icons/SalonIcons";
import { Metadata } from "next";

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return {
      title: "Story Not Found | Two Fold Beauty Salon Dubai",
    };
  }

  return {
    title: `${post.title} | Two Fold Beauty Salon Journal`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="bg-[#FFF9F6] min-h-screen text-[#200508]">
      
      {/* ─── 1. Article Header ─── */}
      <section className="pt-28 pb-12 px-6 sm:px-10 max-w-4xl mx-auto">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-[#942548] font-bold hover:-translate-x-1 transition-transform mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Journal</span>
        </Link>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-wider font-sans font-semibold text-[#942548]">
            <span className="bg-[#942548]/10 text-[#942548] px-3 py-1 rounded-[4px]">
              {post.tag}
            </span>
            <span className="flex items-center gap-1 text-black/60">
              <Calendar className="w-3.5 h-3.5" />
              {post.publishDate}
            </span>
            <span className="flex items-center gap-1 text-black/60">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#942548] tracking-tight leading-tight">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-black font-medium font-sans leading-relaxed pt-2">
            {post.excerpt}
          </p>

          {/* Author Block */}
          <div className="pt-4 flex items-center gap-3.5 border-t border-[#942548]/15">
            <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#942548]/30">
              <Image
                src={post.author.image}
                alt={post.author.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-serif font-bold text-[#942548] leading-tight">
                {post.author.name}
              </p>
              <p className="text-xs font-sans text-black/60">
                {post.author.role} · Two Fold Atelier Dubai
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. Hero Visual ─── */}
      <section className="px-6 sm:px-10 max-w-5xl mx-auto pb-12">
        <div className="relative aspect-[16/9] rounded-[4px] border-0 overflow-hidden shadow-2xl bg-black/5">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1200px) 100vw, 1100px"
          />
        </div>
      </section>

      {/* ─── 3. Article Body Content ─── */}
      <section className="px-6 sm:px-10 max-w-3xl mx-auto pb-16 space-y-10">
        {post.content.map((sec, idx) => (
          <div key={idx} className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#942548] tracking-tight">
              {sec.heading}
            </h2>

            {sec.paragraphs.map((p, pIdx) => (
              <p
                key={pIdx}
                className="text-sm sm:text-base text-black/85 font-medium font-sans leading-relaxed"
              >
                {p}
              </p>
            ))}

            {sec.quote && (
              <div className="my-8 p-6 sm:p-8 rounded-[4px] bg-[#942548] text-white border-0 shadow-lg relative">
                <Quote className="w-8 h-8 text-[#E8A9BA] mb-2 opacity-80" />
                <p className="font-serif text-lg sm:text-xl font-light italic leading-snug">
                  &ldquo;{sec.quote}&rdquo;
                </p>
                <span className="text-[11px] font-sans uppercase tracking-widest text-[#E8A9BA] font-bold block mt-3">
                  — {post.author.name}
                </span>
              </div>
            )}
          </div>
        ))}

        {/* In-Article Atelier Reassurance */}
        <div className="mt-12 p-6 sm:p-8 bg-white rounded-[4px] border-0 shadow-md space-y-4">
          <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#942548] font-bold block">
            TWO FOLD SANCTUARY STANDARD
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#942548]">
            Experience This Treatment In Your Home
          </h3>
          <p className="text-xs sm:text-sm text-black font-medium font-sans leading-relaxed">
            Our certified beauty artists travel across all Dubai communities with daylight vanity lamps, hospital-grade single-use kits, and premium cosmetic houses (Dior, Charlotte Tilbury, NARS, OPI).
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href={post.relatedService.href}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[4px] border-0 bg-[#942548] text-white text-xs font-sans uppercase tracking-widest font-semibold hover:bg-[#68141b] transition-all"
            >
              <span>Explore {post.relatedService.name}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={`https://wa.me/971527605106?text=Hello%20Two%20Fold,%20I%20just%20read%20your%20article%20on%20${encodeURIComponent(post.title)}%20and%20would%20like%20to%20inquire.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] border-0 bg-[#25D366] text-white text-xs font-sans uppercase tracking-widest font-semibold hover:bg-[#1ebe5b] transition-all"
            >
              <IconWhatsApp size={16} />
              <span>Inquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* ─── 4. Related Stories ─── */}
      <section className="py-16 px-6 sm:px-10 max-w-6xl mx-auto border-t border-[#942548]/10">
        <div className="flex items-center justify-between mb-8">
          <h3 className="font-serif text-2xl font-light text-[#942548]">
            More From The Atelier Journal
          </h3>
          <Link
            href="/blog"
            className="text-xs uppercase tracking-widest font-sans font-bold text-[#942548] hover:underline"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedPosts.map((rel) => (
            <Link
              key={rel.slug}
              href={`/blog/${rel.slug}`}
              className="group block bg-white rounded-[4px] border-0 overflow-hidden shadow-xs hover:shadow-xl transition-all"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black/5">
                <Image
                  src={rel.image}
                  alt={rel.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 360px"
                />
              </div>
              <div className="p-5 space-y-2">
                <span className="text-[10px] uppercase tracking-wider font-sans font-bold text-[#942548]">
                  {rel.tag}
                </span>
                <h4 className="font-serif text-base font-normal text-[#942548] group-hover:text-[#68141b] line-clamp-2">
                  {rel.title}
                </h4>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </article>
  );
}
