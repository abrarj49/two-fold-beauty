"use client";

import { useState } from "react";
import { Phone, Mail, MessageCircle, MapPin, Clock, ChevronDown, Check } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import { getFAQs } from "@/lib/data";
import { submitApiContact } from "@/lib/api";
import { FAQJsonLd } from "@/components/seo/JsonLd";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = getFAQs();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await submitApiContact({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        service: formData.service,
        message: formData.message,
      });
    } catch (err) {
      console.error("Contact API error:", err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="pt-32 pb-24 bg-[#FBF1EE]">
      <FAQJsonLd faqs={faqs} />

      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-16 text-center">
        <SectionLabel text="Client Concierge" alignment="center" />
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-[#4D0E13] tracking-tight mt-4">
          Contact & <span className="italic">Inquiries</span>
        </h1>
        <p className="max-w-xl mx-auto text-xs sm:text-sm text-[#2A0A0D]/75 font-sans mt-4 leading-relaxed">
          Reach our beauty concierge directly for bridal bookings, custom packages, or prompt appointment inquiries across Dubai.
        </p>
      </section>

      {/* Main Grid: Left Form, Right Contact Info */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#FFF9F6] p-8 sm:p-12 rounded-3xl border border-[#C8A49F]/30 shadow-xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#4D0E13] mb-6">
              Send a Private Message
            </h2>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#4D0E13] text-[#FFF9F6] flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl text-[#4D0E13]">Thank You</h3>
                <p className="text-xs text-[#2A0A0D]/75 font-sans leading-relaxed">
                  Your inquiry has been received. Our beauty coordinator will contact you shortly via phone or WhatsApp.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-sans font-semibold block mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Fatima Al-Maktoum"
                      className="w-full px-4 py-3 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/30 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-sans font-semibold block mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+971 50 000 0000"
                      className="w-full px-4 py-3 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/30 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-sans font-semibold block mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/30 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-sans font-semibold block mb-1.5">
                      Service of Interest
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/30 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                    >
                      <option value="">Select a service category</option>
                      <option value="Bridal Makeup & Hair">Bridal Makeup & Hair</option>
                      <option value="Party Glam Makeup">Party Glam Makeup</option>
                      <option value="Henna Artistry">Henna Artistry</option>
                      <option value="Nails & Pedicure">Nails & Pedicure</option>
                      <option value="Curated Package">Curated Package</option>
                      <option value="Other Inquiries">Other Inquiries</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-sans font-semibold block mb-1.5">
                    Your Message & Date Preferences
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your event, location, timing, or special requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/30 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                  />
                </div>

                <div className="pt-2">
                  <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
                    <span>{isSubmitting ? "Sending Inquiry..." : "Submit Inquiry"}</span>
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Contact Details & Quick Links (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 rounded-3xl bg-[#FFF9F6] border border-[#C8A49F]/30 space-y-6">
              <h3 className="font-serif text-2xl font-light text-[#4D0E13]">
                Direct Contacts
              </h3>

              <div className="space-y-4 text-xs font-sans text-[#2A0A0D]/80">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C8A49F] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#4D0E13]">Phone Direct</span>
                    <a href="tel:+971505088827" className="hover:text-[#4D0E13]">
                      +971 50 508 8827
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-[#C8A49F] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#4D0E13]">WhatsApp Fast Response</span>
                    <a
                      href="https://wa.me/971505088827"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#4D0E13] font-medium underline"
                    >
                      Chat with Concierge →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#C8A49F] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#4D0E13]">Working Hours</span>
                    <p>7 Days a Week: 9:00 AM – 9:00 PM</p>
                    <p className="text-[#C8A49F] text-[11px]">(Early starts available for weddings)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C8A49F] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#4D0E13]">Operating Territory</span>
                    <p>Mobile Service across all Dubai communities, hotels, and venues.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Action Box */}
            <div className="p-8 rounded-3xl bg-[#4D0E13] text-[#FFF9F6] space-y-4">
              <span className="text-[10px] uppercase tracking-widest text-[#C8A49F] font-sans">
                Immediate Response
              </span>
              <h4 className="font-serif text-2xl font-light">
                Prefer WhatsApp?
              </h4>
              <p className="text-xs text-[#FBF1EE]/80 font-sans leading-relaxed">
                Connect directly with our master stylists on WhatsApp for immediate date verification, photos, or inquiries.
              </p>
              <Button
                href="https://wa.me/971505088827?text=Hello%20Two%20Fold%2C%20I%20would%20like%20to%20inquire"
                variant="secondary"
                size="md"
                className="w-full"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                <span>Start WhatsApp Conversation</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Accordion FAQs */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 pt-16 border-t border-[#C8A49F]/20">
        <SectionLabel text="Common Queries" alignment="center" />
        <h2 className="font-serif text-3xl font-light text-[#4D0E13] text-center mb-12">
          Frequently Answered
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="rounded-2xl bg-[#FFF9F6] border border-[#C8A49F]/25 overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-serif text-lg font-medium text-[#4D0E13]"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C8A49F] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-xs sm:text-sm text-[#2A0A0D]/75 font-sans leading-relaxed font-light border-t border-[#C8A49F]/15 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

