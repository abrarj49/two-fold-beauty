import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 py-32 bg-[#FBF1EE]">
      <div className="relative w-20 h-20 mb-6 opacity-60">
        <Image
          src="/brand/logo-icon.svg"
          alt="Two Fold"
          fill
          className="object-contain"
        />
      </div>

      <span className="text-xs uppercase tracking-[0.3em] text-[#C8A49F] font-sans font-medium mb-3">
        404 — Page Not Found
      </span>

      <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#4D0E13] tracking-tight max-w-lg mb-4">
        A Graceful <span className="italic">Detour</span>
      </h1>

      <p className="text-xs sm:text-sm text-[#2A0A0D]/75 font-sans max-w-md mb-8 leading-relaxed font-light">
        The destination you are seeking appears to have moved or does not exist. Allow us to guide you back to our curated collections.
      </p>

      <div className="flex items-center gap-4">
        <Button href="/" variant="primary" size="md">
          <span>Return to Salon Home</span>
        </Button>
        <Button href="/services" variant="outline" size="md">
          <span>Browse Services</span>
        </Button>
      </div>
    </div>
  );
}

