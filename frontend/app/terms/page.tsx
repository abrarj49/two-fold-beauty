import PageHero from "@/components/media/PageHero";

export const metadata = {
  title: "Terms of Service | Two Fold Beauty Salon Dubai",
  description: "Terms of service, booking and cancellation policies for Two Fold Beauty Salon Dubai.",
};

export default function TermsPage() {
  return (
    <div className="pb-24 bg-[#FBF1EE]">
      {/* ─── Animated Siella-Inspired PageHero ─── */}
      <PageHero
        scriptTitle="Terms"
        subtitle="CLIENT POLICIES & CARE"
        statement="Clear, transparent guidelines for reservations, cancellations, and client satisfaction across Dubai."
        compact={true}
      />

      <div className="max-w-3xl mx-auto px-6 sm:px-8 pt-12">
        <div className="prose prose-burgundy text-xs sm:text-sm text-black font-medium font-sans space-y-6 leading-relaxed font-light">
          <p>
            Welcome to Two Fold Beauty Salon. By reserving an appointment or engaging our mobile beauty services across Dubai, you agree to the following terms and conditions.
          </p>

          <h2 className="font-serif text-xl text-[#942548] font-medium pt-4">
            1. Appointment Reservations & Confirmations
          </h2>
          <p>
            Appointments are confirmed once verified by our concierge via WhatsApp or email. For bridal packages, a 50% advance deposit is required to secure priority date scheduling, with the remaining balance due on the service date.
          </p>

          <h2 className="font-serif text-xl text-[#942548] font-medium pt-4">
            2. Cancellation Policy
          </h2>
          <p>
            We require at least 48 hours notice for cancellations or rescheduling of individual appointments. For comprehensive bridal collections, 7 days notice is required due to the reserved artist team and preparation schedule.
          </p>

          <h2 className="font-serif text-xl text-[#942548] font-medium pt-4">
            3. Home & Suite Environment
          </h2>
          <p>
            Clients must provide a safe, well-lit, and smoke-free area with access to power outlets for hairstyling equipment and natural or ambient lighting for makeup precision.
          </p>

          <h2 className="font-serif text-xl text-[#942548] font-medium pt-4">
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

