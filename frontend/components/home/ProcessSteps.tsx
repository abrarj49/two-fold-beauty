import SectionLabel from "@/components/ui/SectionLabel";

const steps = [
  {
    num: "01",
    title: "Reserve Your Sanctuary",
    desc: "Select your desired treatment, custom bridal bundle, or express service. Choose your home, hotel suite, or event venue anywhere across Dubai.",
    offset: false,
  },
  {
    num: "02",
    title: "Bespoke Consultation & Setup",
    desc: "Our licensed master artists arrive with sanitized tools, ring lighting, and international couture cosmetics, turning your space into a private spa suite.",
    offset: true,
  },
  {
    num: "03",
    title: "The Unhurried Transformation",
    desc: "Relax in your private haven while we craft long-lasting, camera-ready makeup, flawless hair updos, or intricate henna artistry.",
    offset: false,
  },
];

export default function ProcessSteps() {
  return (
    <section className="py-14 sm:py-36 px-6 sm:px-8 bg-[#FBF1EE] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16 sm:mb-24">
          <SectionLabel text="The Ritual Experience" alignment="left" />
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#942548] tracking-tight">
            Seamless Elegance, Delivered
          </h2>
          <p className="text-xs sm:text-sm text-black font-medium font-sans mt-4 leading-relaxed">
            From the initial consultation to the final set-spray touch, our mobile beauty experience is designed for uninterrupted serenity.
          </p>
        </div>

        {/* 3 Steps with varied offsets and serif numerals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 relative">
          {/* Subtle Hairline Connector on desktop */}
          <div className="hidden md:block absolute top-12 left-12 right-12 h-[1px] bg-gradient-to-r from-[#C8A49F]/20 via-[#C8A49F]/50 to-[#C8A49F]/20 pointer-events-none" />

          {steps.map((step, idx) => (
            <div
              key={idx}
              className={`flex flex-col relative z-10 ${
                step.offset ? "md:translate-y-8" : ""
              }`}
            >
              {/* Giant Serif Number */}
              <div className="flex items-baseline gap-4 mb-4">
                <span className="font-serif text-6xl sm:text-7xl font-extralight text-[#C8A49F] leading-none">
                  {step.num}
                </span>
                <span className="h-[1px] flex-grow bg-[#C8A49F]/30" />
              </div>

              <h3 className="font-serif text-2xl font-normal text-[#942548] mb-3">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#2A0A0D]/75 font-sans leading-relaxed font-light">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

