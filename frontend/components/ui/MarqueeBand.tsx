import Image from "next/image";

interface MarqueeBandProps {
  words?: string[];
  variant?: "blush" | "burgundy" | "rose";
  speed?: "normal" | "slow" | "fast";
}

export default function MarqueeBand({
  words = [
    "Bridal Artistry",
    "Party Makeup",
    "Hair Styling & Updos",
    "Intricate Henna",
    "Luxury Manicure & Pedicure",
    "Facial Glow Treatments",
    "Body Waxing",
    "Kids Pamper",
    "Mobile Hotel & Home Service",
  ],
  variant = "blush",
  speed = "normal",
}: MarqueeBandProps) {
  const variantStyles = {
    blush: "bg-[#F5E3DE] text-[#942548] border-y border-[#C8A49F]/30",
    burgundy: "bg-[#942548] text-[#FBF1EE] border-y border-[#C8A49F]/20",
    rose: "bg-[#C8A49F] text-[#942548] border-y border-[#942548]/20",
  };

  return (
    <div className={`w-full overflow-hidden py-3.5 select-none ${variantStyles[variant]}`}>
      <div className="flex w-max animate-marquee">
        {/* Render twice for seamless continuous loop */}
        {[...words, ...words].map((word, i) => (
          <div key={i} className="flex items-center gap-6 sm:gap-8 mx-3 sm:mx-4 shrink-0">
            <span className="font-serif text-base sm:text-lg tracking-wider uppercase font-light">
              {word}
            </span>
            <span className="relative w-3.5 h-3.5 opacity-60 inline-block">
              <Image
                src="/brand/logo-icon.svg"
                alt="TF"
                fill
                className={`object-contain ${variant === "burgundy" ? "filter invert" : ""}`}
              />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

