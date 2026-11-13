import { MessageCircle, MapPin, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";

const areas = [
  "Palm Jumeirah",
  "Downtown Dubai",
  "Dubai Marina & JBR",
  "Emirates Hills",
  "Jumeirah 1, 2 & 3",
  "DIFC & City Walk",
  "Dubai Hills Estate",
  "Arabian Ranches",
  "Business Bay",
  "All Dubai Emirates & Hotels",
];

export default function AreasWhatsAppBand() {
  return (
    <section className="bg-[#4D0E13] text-[#FFF9F6] py-20 sm:py-28 px-6 sm:px-8 relative overflow-hidden">
      {/* Decorative Golden Ambient Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#B88A6A]/15 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto text-center relative z-10 space-y-8">
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.3em] text-[#C8A49F] font-sans">
          <MapPin className="w-3.5 h-3.5 text-[#C8A49F]" />
          <span>Mobile Care Across Dubai</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-[#FFF9F6] tracking-tight max-w-3xl mx-auto leading-tight">
          Ready for Your Private <span className="italic text-[#C8A49F]">Transformation?</span>
        </h2>

        <p className="text-xs sm:text-sm text-[#FBF1EE]/80 max-w-xl mx-auto font-sans leading-relaxed font-light">
          Whether preparing for a fairytale wedding, an international red-carpet gala, or a weekend self-care ritual at your residence, our team is at your service.
        </p>

        {/* Big WhatsApp Magnetic Action */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            href="https://wa.me/971505088827?text=Hello%20Two%20Fold%20Beauty%2C%20I%20would%20like%20to%20reserve%20an%20appointment"
            variant="secondary"
            size="lg"
            className="shadow-2xl !px-10 !py-4 text-xs font-semibold"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            <span>Book Instantly on WhatsApp</span>
          </Button>

          <Button
            href="/contact"
            variant="outline"
            size="lg"
            className="!text-white !border-white/30 hover:!bg-white/10"
          >
            <span>Inquire Special Event</span>
          </Button>
        </div>

        {/* Covered Districts Pill Cloud */}
        <div className="pt-10 border-t border-white/10">
          <p className="text-[11px] uppercase tracking-widest text-[#C8A49F] mb-4 font-sans">
            Frequent Destinations:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs text-white/70 font-sans">
            {areas.map((area, i) => (
              <span
                key={i}
                className="px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-[11px] tracking-wide"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

