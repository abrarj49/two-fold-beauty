"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Calendar, Clock, MapPin, User, MessageCircle, ArrowRight, ArrowLeft } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import { submitApiBooking } from "@/lib/api";

interface BookingState {
  services: string[];
  package: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  area: string;
  address: string;
  notes: string;
}

const serviceOptions = [
  "Bridal Makeup (Complimentary Trial) — AED 800+",
  "Party Glam Makeup — AED 400+",
  "Photoshoot Makeup — AED 500+",
  "Bridal Hair Styling & Updo — AED 500+",
  "Hollywood Curls & Waves — AED 250+",
  "Full Hands & Feet Bridal Henna — AED 400+",
  "Arabic Floral Henna — AED 200+",
  "Russian Gel Manicure & Polish — AED 120+",
  "Spa Pedicure & Foot Treatment — AED 150+",
  "Hydrating Facial Glow — AED 180+",
  "Full Body Waxing Package — AED 350+",
];

const packageOptions = [
  "None (Individual Services Selected)",
  "Bridal Platinum Ceremony (Full Makeup, Hair, Henna, Trial) — AED 3,000",
  "Bridal Gold Package (Makeup, Hair Updo, Trial) — AED 2,200",
  "Party Glam Package (Makeup + Hair Styling) — AED 650",
  "Henna Bridal Exclusive (Hands & Feet) — AED 500",
];

const dubaiAreas = [
  "Palm Jumeirah",
  "Downtown Dubai / Burj Khalifa District",
  "Dubai Marina & JBR",
  "Emirates Hills / The Meadows",
  "Jumeirah (1, 2, 3)",
  "DIFC / City Walk",
  "Dubai Hills Estate",
  "Arabian Ranches",
  "Business Bay",
  "Al Barsha / Umm Suqeim",
  "Other Dubai Community / Hotel Venue",
];

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiWaLink, setApiWaLink] = useState<string | null>(null);
  const [booking, setBooking] = useState<BookingState>({
    services: [],
    package: packageOptions[0],
    date: "",
    time: "10:00 AM",
    name: "",
    phone: "",
    email: "",
    area: dubaiAreas[0],
    address: "",
    notes: "",
  });

  const toggleService = (svc: string) => {
    setBooking((prev) => {
      const exists = prev.services.includes(svc);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((s) => s !== svc)
          : [...prev.services, svc],
      };
    });
  };

  const getWhatsAppLink = () => {
    if (apiWaLink) return apiWaLink;
    const text = encodeURIComponent(
      `*Two Fold Beauty — Booking Request*\n\n` +
      `👤 *Client:* ${booking.name}\n` +
      `📞 *Phone:* ${booking.phone}\n` +
      `📅 *Date:* ${booking.date || "To be confirmed"}\n` +
      `⏰ *Time:* ${booking.time}\n` +
      `📍 *Location:* ${booking.area}, ${booking.address}\n\n` +
      `💄 *Package:* ${booking.package}\n` +
      `✨ *Services:* ${booking.services.length > 0 ? booking.services.join(", ") : "Package selected"}\n` +
      `📝 *Notes:* ${booking.notes || "None"}`
    );
    return `https://wa.me/971505088827?text=${text}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await submitApiBooking({
        name: booking.name,
        phone: booking.phone,
        email: booking.email,
        package: booking.package !== packageOptions[0] ? booking.package : undefined,
        serviceIds: booking.services,
        date: booking.date || "TBD",
        time: booking.time,
        area: booking.area,
        address: booking.address,
        notes: booking.notes,
      });
      if (res?.whatsappLink) {
        setApiWaLink(res.whatsappLink);
      }
    } catch (err) {
      console.error("Booking API error:", err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <div className="pt-32 pb-24 bg-[#FBF1EE]">
      {/* Header */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 mb-12 text-center">
        <SectionLabel text="Reserve Mobile Care" alignment="center" />
        <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#4D0E13] tracking-tight mt-4">
          Book an <span className="italic">Appointment</span>
        </h1>
        <p className="max-w-xl mx-auto text-xs sm:text-sm text-[#2A0A0D]/75 font-sans mt-4 leading-relaxed">
          Follow 4 simple steps to reserve your date. Our team will verify artist availability and confirm your private suite appointment immediately.
        </p>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-3 sm:gap-6 mt-10 text-xs font-sans">
          {[
            { num: 1, label: "Services" },
            { num: 2, label: "Date & Time" },
            { num: 3, label: "Sanctuary Details" },
            { num: 4, label: "Review" },
          ].map((s) => (
            <div key={s.num} className="flex items-center gap-2">
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${
                  step === s.num
                    ? "bg-[#4D0E13] text-[#FFF9F6]"
                    : step > s.num
                    ? "bg-[#C8A49F] text-[#4D0E13]"
                    : "bg-[#FFF9F6] text-[#2A0A0D]/50 border border-[#C8A49F]/30"
                }`}
              >
                {step > s.num ? "✓" : s.num}
              </span>
              <span
                className={`hidden sm:inline-block font-medium ${
                  step === s.num ? "text-[#4D0E13]" : "text-[#2A0A0D]/50"
                }`}
              >
                {s.label}
              </span>
              {s.num < 4 && <span className="w-4 h-[1px] bg-[#C8A49F]/30 hidden sm:inline-block" />}
            </div>
          ))}
        </div>
      </section>

      {/* Main Multi-Step Form */}
      <section className="max-w-3xl mx-auto px-6 sm:px-8">
        <div className="bg-[#FFF9F6] p-8 sm:p-12 rounded-3xl border border-[#C8A49F]/30 shadow-2xl">
          {submitted ? (
            /* Success State with WhatsApp Link */
            <div className="text-center py-8 space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#4D0E13] text-[#FFF9F6] flex items-center justify-center mx-auto shadow-lg">
                <Check className="w-8 h-8" />
              </div>
              <h2 className="font-serif text-3xl font-light text-[#4D0E13]">
                Booking Request Recorded
              </h2>
              <p className="text-xs sm:text-sm text-[#2A0A0D]/80 font-sans leading-relaxed max-w-md mx-auto">
                Thank you, {booking.name}. Your details have been submitted to our concierge. To confirm your artist immediately without waiting, click below to open WhatsApp:
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#4D0E13] text-[#FFF9F6] text-xs uppercase tracking-[0.2em] font-medium shadow-xl hover:bg-[#64151C] transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Confirmation on WhatsApp</span>
                </a>
                <Button href="/" variant="outline" size="md">
                  <span>Return Home</span>
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* STEP 1: SERVICE & PACKAGE SELECTION */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl font-light text-[#4D0E13]">
                      Step 1: Choose Your Package or Services
                    </h3>
                    <p className="text-xs text-[#2A0A0D]/70 font-sans mt-1">
                      Choose an all-inclusive bundle or tick custom individual services.
                    </p>
                  </div>

                  {/* Curated Package Dropdown */}
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-sans font-semibold block mb-2">
                      All-Inclusive Package (Optional)
                    </label>
                    <select
                      value={booking.package}
                      onChange={(e) => setBooking({ ...booking, package: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/30 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                    >
                      {packageOptions.map((pkg, i) => (
                        <option key={i} value={pkg}>
                          {pkg}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Individual Services Checklist */}
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-sans font-semibold block mb-2">
                      Or Select Individual Services
                    </label>
                    <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                      {serviceOptions.map((svc, i) => {
                        const isChecked = booking.services.includes(svc);
                        return (
                          <div
                            key={i}
                            onClick={() => toggleService(svc)}
                            className={`p-3 rounded-xl border text-xs font-sans flex items-center justify-between cursor-pointer transition-colors ${
                              isChecked
                                ? "bg-[#4D0E13] text-[#FFF9F6] border-[#4D0E13]"
                                : "bg-[#FBF1EE] text-[#2A0A0D] border-[#C8A49F]/20 hover:border-[#4D0E13]/40"
                            }`}
                          >
                            <span>{svc}</span>
                            <span
                              className={`w-4 h-4 rounded-md border flex items-center justify-center ${
                                isChecked ? "border-white bg-white text-[#4D0E13]" : "border-[#C8A49F]"
                              }`}
                            >
                              {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-6 flex justify-end">
                    <Button onClick={() => setStep(2)} variant="primary" size="md">
                      <span>Next: Date & Time</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 2: DATE & TIME */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl font-light text-[#4D0E13]">
                      Step 2: Date & Preferred Timing
                    </h3>
                    <p className="text-xs text-[#2A0A0D]/70 font-sans mt-1">
                      Operating 7 days a week. Early morning timings available for weddings.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-sans font-semibold block mb-2">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={booking.date}
                        onChange={(e) => setBooking({ ...booking, date: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/30 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-sans font-semibold block mb-2">
                        Preferred Start Time
                      </label>
                      <select
                        value={booking.time}
                        onChange={(e) => setBooking({ ...booking, time: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/30 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                      >
                        <option value="06:00 AM (Early Bridal)">06:00 AM (Early Bridal)</option>
                        <option value="08:00 AM (Morning Bridal)">08:00 AM (Morning Bridal)</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="12:00 PM (Noon)">12:00 PM (Noon)</option>
                        <option value="02:00 PM">02:00 PM</option>
                        <option value="04:00 PM (Evening Prep)">04:00 PM (Evening Prep)</option>
                        <option value="06:00 PM">06:00 PM</option>
                        <option value="07:30 PM (Late Session)">07:30 PM (Late Session)</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-6 flex justify-between">
                    <Button onClick={() => setStep(1)} variant="outline" size="md">
                      <ArrowLeft className="w-4 h-4 mr-1" />
                      <span>Back</span>
                    </Button>
                    <Button
                      onClick={() => {
                        if (!booking.date) {
                          alert("Please choose a date");
                          return;
                        }
                        setStep(3);
                      }}
                      variant="primary"
                      size="md"
                    >
                      <span>Next: Location Details</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 3: SANCTUARY & CONTACT DETAILS */}
              {step === 3 && (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl font-light text-[#4D0E13]">
                      Step 3: Location & Contact
                    </h3>
                    <p className="text-xs text-[#2A0A0D]/70 font-sans mt-1">
                      Where would you like us to set up your private beauty station?
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-sans font-semibold block mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={booking.name}
                        onChange={(e) => setBooking({ ...booking, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/30 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-sans font-semibold block mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={booking.phone}
                        onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
                        placeholder="+971 50 000 0000"
                        className="w-full px-4 py-3 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/30 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-sans font-semibold block mb-1">
                        Dubai Community / Area *
                      </label>
                      <select
                        value={booking.area}
                        onChange={(e) => setBooking({ ...booking, area: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/30 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                      >
                        {dubaiAreas.map((area, i) => (
                          <option key={i} value={area}>
                            {area}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-sans font-semibold block mb-1">
                        Villa / Apt / Hotel Room *
                      </label>
                      <input
                        type="text"
                        required
                        value={booking.address}
                        onChange={(e) => setBooking({ ...booking, address: e.target.value })}
                        placeholder="e.g. Villa 14, Frond C or Hotel Suite 1204"
                        className="w-full px-4 py-3 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/30 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-sans font-semibold block mb-1">
                      Special Requests / Skin Sensitivities
                    </label>
                    <textarea
                      rows={2}
                      value={booking.notes}
                      onChange={(e) => setBooking({ ...booking, notes: e.target.value })}
                      placeholder="e.g. Sensitive skin, bridal veil to integrate, quiet session..."
                      className="w-full px-4 py-3 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/30 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                    />
                  </div>

                  <div className="pt-6 flex justify-between">
                    <Button onClick={() => setStep(2)} variant="outline" size="md">
                      <ArrowLeft className="w-4 h-4 mr-1" />
                      <span>Back</span>
                    </Button>
                    <Button
                      onClick={() => {
                        if (!booking.name || !booking.phone || !booking.address) {
                          alert("Please complete required contact and address details");
                          return;
                        }
                        setStep(4);
                      }}
                      variant="primary"
                      size="md"
                    >
                      <span>Review Booking</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 4: REVIEW & CONFIRM */}
              {step === 4 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl font-light text-[#4D0E13]">
                      Step 4: Review Your Request
                    </h3>
                    <p className="text-xs text-[#2A0A0D]/70 font-sans mt-1">
                      Please confirm your appointment summary before final submission.
                    </p>
                  </div>

                  {/* Summary Box */}
                  <div className="p-6 rounded-2xl bg-[#FBF1EE] border border-[#C8A49F]/30 space-y-4 text-xs font-sans">
                    <div className="flex justify-between border-b pb-2 border-current/15">
                      <span className="text-[#4D0E13] font-semibold">Client:</span>
                      <span>
                        {booking.name} ({booking.phone})
                      </span>
                    </div>

                    <div className="flex justify-between border-b pb-2 border-current/15">
                      <span className="text-[#4D0E13] font-semibold">Date & Time:</span>
                      <span>
                        {booking.date} at {booking.time}
                      </span>
                    </div>

                    <div className="flex justify-between border-b pb-2 border-current/15">
                      <span className="text-[#4D0E13] font-semibold">Sanctuary Location:</span>
                      <span>
                        {booking.area} — {booking.address}
                      </span>
                    </div>

                    <div className="border-b pb-2 border-current/15">
                      <span className="text-[#4D0E13] font-semibold block mb-1">
                        Package / Treatments:
                      </span>
                      {booking.package !== packageOptions[0] && (
                        <p className="font-serif text-sm text-[#4D0E13] font-medium">
                          {booking.package}
                        </p>
                      )}
                      {booking.services.length > 0 && (
                        <ul className="list-disc list-inside mt-1 text-[#2A0A0D]/80">
                          {booking.services.map((s, idx) => (
                            <li key={idx}>{s}</li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {booking.notes && (
                      <div>
                        <span className="text-[#4D0E13] font-semibold block mb-1">Notes:</span>
                        <p className="italic text-[#2A0A0D]/70">{booking.notes}</p>
                      </div>
                    )}
                  </div>

                  <div className="pt-6 flex justify-between">
                    <Button onClick={() => setStep(3)} variant="outline" size="md">
                      <ArrowLeft className="w-4 h-4 mr-1" />
                      <span>Back</span>
                    </Button>
                    <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
                      <span>{isSubmitting ? "Recording Request..." : "Confirm & Send Request"}</span>
                      <Check className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

