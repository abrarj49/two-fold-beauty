import SectionLabel from "@/components/ui/SectionLabel";

export const metadata = {
  title: "Terms of Service | Two Fold Beauty Salon Dubai",
  description: "Terms of service, booking and cancellation policies for Two Fold Beauty Salon Dubai.",
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-24 bg-[#FBF1EE]">
      <div className="max-w-3xl mx-auto px-6 sm:px-8">
        <SectionLabel text="Terms & Conditions" alignment="left" />
        <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#4D0E13] tracking-tight mt-4 mb-8">
          Terms of Service
        </h1>

        <div className="prose prose-burgundy text-xs sm:text-sm text-[#2A0A0D]/80 font-sans space-y-6 leading-relaxed font-light">
          <p>
            Welcome to Two Fold Beauty Salon. By reserving an appointment or engaging our mobile beauty services across Dubai, you agree to the following terms and conditions.
          </p>

          <h2 className="font-serif text-xl text-[#4D0E13] font-medium pt-4">
            1. Appointment Reservations & Confirmations
          </h2>
          <p>
            Appointments are confirmed once verified by our concierge via WhatsApp or email. For bridal packages, a 50% advance deposit is required to secure priority date scheduling, with the remaining balance due on the service date.
          </p>

          <h2 className="font-serif text-xl text-[#4D0E13] font-medium pt-4">
            2. Cancellation Policy
          </h2>
          <p>
            We require at least 48 hours notice for cancellations or rescheduling of individual appointments. For comprehensive bridal collections, 7 days notice is required due to the reserved artist team and preparation schedule.
          </p>

          <h2 className="font-serif text-xl text-[#4D0E13] font-medium pt-4">
            3. Home & Suite Environment
          </h2>
          <p>
            Clients must provide a safe, well-lit, and smoke-free area with access to power outlets for hairstyling equipment and natural or ambient lighting for makeup precision.
          </p>

          <h2 className="font-serif text-xl text-[#4D0E13] font-medium pt-4">
            4. Allergies & Sensitivities
          </h2>
          <p>
            Please advise our artists of any known skin conditions, allergies, or sensitivities prior to treatment commencement to ensure suitable hypoallergenic product selection.
          </p>
        </div>
      </div>
    </div>
  );
}

