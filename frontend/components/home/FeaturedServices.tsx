import Link from "next/link";
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";

interface FeaturedService {
  name: string;
  category: string;
  priceFrom: number;
  duration: string;
  image: string;
  href: string;
  offset?: boolean;
}

const featured: FeaturedService[] = [
  {
    name: "Bridal Makeup & Complimentary Trial",
    category: "Makeup",
    priceFrom: 800,
    duration: "2-3 Hours",
    image: "/media/luxury_bridal_makeup_application_hero.webp",
    href: "/services/makeup/bridal-makeup",
    offset: false,
  },
  {
    name: "Couture Bridal Updo & Veil Placement",
    category: "Hair",
    priceFrom: 500,
    duration: "2 Hours",
    image: "/media/bridal_updo_hairstyle_portfolio.webp",
    href: "/services/hair/bridal-hair-styling",
    offset: true,
  },
  {
    name: "Full Hands & Feet Bridal Henna",
    category: "Henna",
    priceFrom: 400,
    duration: "4-6 Hours",
    image: "/media/indian_bridal_henna_portfolio.webp",
    href: "/services/henna/bridal-henna",
    offset: false,
  },
  {
    name: "Celebration Party Glam & Lashes",
    category: "Makeup",
    priceFrom: 400,
    duration: "1-1.5 Hours",
    image: "/media/dramatic_party_makeup.webp",
    href: "/services/makeup/party-makeup",
    offset: true,
  },
];

export default function FeaturedServices() {
  return (
    <section className="py-14 sm:py-36 px-6 sm:px-8 bg-[#FBF1EE] border-t border-[#C8A49F]/20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <SectionLabel text="Featured Creations" alignment="left" />
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#942548] tracking-tight">
              Most Requested Transformations
            </h2>
          </div>
          <Button href="/services" variant="outline" size="sm">
            View All Services
          </Button>
        </div>

        {/* Asymmetrical Editorial Photo Grid (Anti-AI Rule: Varied heights & offsets) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((item, idx) => (
            <div
              key={idx}
              className={`flex flex-col group ${
                item.offset ? "md:translate-y-8" : ""
              }`}
            >
              {/* Photo Frame with subtle warm tint */}
              <Link href={item.href} className="block overflow-hidden rounded-2xl relative aspect-[3/4] mb-4 photo-warm-grade">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-[#FFF9F6]/90 backdrop-blur-sm text-[#942548] text-[10px] uppercase tracking-widest font-sans font-semibold px-3 py-1 rounded-full border border-[#C8A49F]/30">
                    {item.category}
                  </span>
                </div>
              </Link>

              {/* Typographic Caption (No boxed card!) */}
              <div className="flex flex-col justify-between flex-grow pt-2">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#2A0A0D] group-hover:text-[#942548] transition-colors leading-snug">
                    <Link href={item.href}>{item.name}</Link>
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-black font-medium font-sans mt-2">
                    <span>{item.duration}</span>
                    <span className="w-1 h-1 rounded-full bg-[#C8A49F]" />
                    <span className="font-semibold text-[#942548]">
                      From AED {item.priceFrom}
                    </span>
                  </div>
                </div>

                <div className="pt-4">
                  <Link
                    href={`/book?service=${encodeURIComponent(item.name)}`}
                    className="inline-flex items-center text-xs uppercase tracking-[0.2em] font-semibold text-[#942548] hover:text-[#C8A49F] transition-colors group-hover:translate-x-1"
                  >
                    <span>Reserve Date →</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

