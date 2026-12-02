"use client";

import { useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import { submitApiNewsletter } from "@/lib/api";

export default function NewsletterBand() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    try {
      await submitApiNewsletter(email);
    } catch (err) {
      console.error("Newsletter API error:", err);
    } finally {
      setIsSubmitting(false);
      setSubscribed(true);
    }
  };

  return (
    <section className="py-12 sm:py-16 px-6 sm:px-8 bg-[#F5E3DE] border-t border-[#C8A49F]/30">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <SectionLabel text="Privilege & Journal" alignment="center" />
        <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#942548] tracking-tight">
          Beauty Notes & Seasonal Invitations
        </h2>
        <p className="text-xs sm:text-sm text-black font-medium font-sans font-normal leading-relaxed">
          Receive occasional missives on seasonal bridal trends, skincare rituals, and early availability for Dubai high season celebrations.
        </p>

        {subscribed ? (
          <div className="p-4 rounded-2xl bg-[#FFF9F6] border border-[#C8A49F]/40 text-[#942548] font-serif text-lg">
            Thank you for subscribing. Welcome to Two Fold.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-grow px-5 py-3.5 rounded-full bg-[#FFF9F6] border border-[#C8A49F]/40 text-xs text-[#2A0A0D] placeholder:text-[#2A0A0D]/40 focus:outline-none focus:border-[#942548] transition-colors"
            />
            <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
              <span>{isSubmitting ? "Subscribing..." : "Subscribe"}</span>
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}

