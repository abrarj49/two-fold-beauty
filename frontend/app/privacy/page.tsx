import PageHero from "@/components/media/PageHero";

export const metadata = {
  title: "Privacy Policy | Two Fold Beauty Salon Dubai",
  description: "Privacy policy and client data protection standards at Two Fold Beauty Salon Dubai.",
};

export default function PrivacyPage() {
  return (
    <div className="pb-24 bg-[#FBF1EE]">
      {/* ─── Animated Siella-Inspired PageHero ─── */}
      <PageHero
        scriptTitle="Privacy"
        subtitle="CLIENT DISCRETION & DATA"
        statement="How your personal information is protected with absolute confidentiality when reserving mobile beauty care."
        compact={true}
      />

      <div className="max-w-3xl mx-auto px-6 sm:px-8 pt-12">
        <div className="prose prose-burgundy text-xs sm:text-sm text-black font-medium font-sans space-y-6 leading-relaxed font-light">
          <p>
            At Two Fold Beauty Salon (referred to as &quot;Two Fold&quot;, &quot;we&quot;, &quot;our&quot;), we place paramount importance on client discretion and confidentiality. This Privacy Policy outlines how your personal details are collected, handled, and safeguarded when scheduling appointments or communicating with our team.
          </p>

          <h2 className="font-serif text-xl text-[#942548] font-medium pt-4">
            1. Information We Collect
          </h2>
          <p>
            When reserving a home service appointment or inquiring via WhatsApp or web forms, we collect relevant information including your name, contact phone number, email address, preferred appointment date, and your residential or hotel suite address in Dubai.
          </p>

          <h2 className="font-serif text-xl text-[#942548] font-medium pt-4">
            2. Purpose of Collection
          </h2>
          <p>
            Your information is strictly utilized to coordinate artist arrivals, verify service specifications, customize beauty formulations for sensitive skin types, and confirm bookings. We do not sell or lease client information to external third parties.
          </p>

          <h2 className="font-serif text-xl text-[#942548] font-medium pt-4">
            3. Discretion & Safety
          </h2>
          <p>
            All staff adhere to strict confidentiality agreements. Photographs or videos taken during bridal or gala sessions are shared only with explicit, documented client consent.
          </p>

          <h2 className="font-serif text-xl text-[#942548] font-medium pt-4">
            4. Inquiries & Corrections
          </h2>
          <p>
            For any queries or updates regarding your client profile, please email our concierge at{" "}
            <a href="mailto:contact@twofoldbeauty.ae" className="text-[#942548] underline font-medium">
              contact@twofoldbeauty.ae
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

