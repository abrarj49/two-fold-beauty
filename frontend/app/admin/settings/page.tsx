"use client";

import { useEffect, useState } from "react";
import {
  Settings,
  Save,
  Check,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Globe,
  Bell,
  AlertCircle,
} from "lucide-react";
import { adminGetSettings, adminUpdateSettings } from "@/lib/adminApi";

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    brandName: "Two Fold Beauty Salon",
    tagline: "Mobile Luxury Beauty Care in Dubai",
    phone: "+971 50 508 8827",
    whatsapp: "+971 50 508 8827",
    email: "concierge@twofoldbeauty.ae",
    address: "Al Meydan Rd, Nad Al Sheba 1, Dubai, UAE",
    workingHours: "Daily 9:00 AM – 10:00 PM (Mobile Service Across Dubai)",
    instagram: "twofoldbeauty.ae",
    announcementEnabled: true,
    announcementText: "Now accepting bookings for the 2026 Dubai Wedding Season. Complimentary trial session included with all bridal packages.",
  });

  useEffect(() => {
    adminGetSettings()
      .then((res) => {
        if (res.success && res.data) {
          setForm({
            brandName: res.data.brandName || "Two Fold Beauty Salon",
            tagline: res.data.tagline || "Mobile Luxury Beauty Care in Dubai",
            phone: res.data.phone || "+971 50 508 8827",
            whatsapp: res.data.whatsapp || "+971 50 508 8827",
            email: res.data.email || "concierge@twofoldbeauty.ae",
            address: res.data.address || "Al Meydan Rd, Nad Al Sheba 1, Dubai, UAE",
            workingHours: res.data.workingHours || "Daily 9:00 AM – 10:00 PM",
            instagram: res.data.instagram || "twofoldbeauty.ae",
            announcementEnabled: Boolean(res.data.announcementEnabled),
            announcementText: res.data.announcementText || "",
          });
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaved(false);

    try {
      const res = await adminUpdateSettings({
        ...form,
        announcementEnabled: form.announcementEnabled ? 1 : 0,
      });
      if (res.success) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      } else {
        setError(res.error || "Failed to update settings");
      }
    } catch (err: any) {
      setError(err.message || "Failed to reach backend API");
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* ─── Header ─── */}
      <div className="bg-[#FFF9F6] p-6 rounded-3xl border border-[#C8A49F]/30 shadow-sm flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl text-[#4D0E13]">
            Salon Configuration & Brand Settings
          </h2>
          <p className="text-xs text-[#2A0A0D]/60 font-sans mt-0.5">
            Update phone numbers, WhatsApp concierge links, and announcement banners
          </p>
        </div>

        {saved && (
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-sans font-medium">
            <Check className="w-3.5 h-3.5" />
            <span>Settings Saved</span>
          </div>
        )}
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs font-sans flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      {/* ─── Settings Form ─── */}
      <form onSubmit={handleSave} className="space-y-6">
        {/* Contact Information */}
        <div className="bg-[#FFF9F6] p-8 rounded-3xl border border-[#C8A49F]/30 shadow-sm space-y-4">
          <h3 className="font-serif text-xl text-[#4D0E13]">
            Direct Concierge Contacts
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
            <div>
              <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                Primary Phone Number
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                />
                <Phone className="w-3.5 h-3.5 text-[#C8A49F] absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                WhatsApp Concierge Number
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={form.whatsapp}
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                />
                <MessageCircle className="w-3.5 h-3.5 text-[#C8A49F] absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                Concierge Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                />
                <Mail className="w-3.5 h-3.5 text-[#C8A49F] absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                Instagram Handle
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={form.instagram}
                  onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                />
                <Globe className="w-3.5 h-3.5 text-[#C8A49F] absolute left-3 top-3" />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                Physical Address / Studio Location
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                />
                <MapPin className="w-3.5 h-3.5 text-[#C8A49F] absolute left-3 top-3" />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                Working & Operating Hours
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={form.workingHours}
                  onChange={(e) => setForm({ ...form, workingHours: e.target.value })}
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                />
                <Clock className="w-3.5 h-3.5 text-[#C8A49F] absolute left-3 top-3" />
              </div>
            </div>
          </div>
        </div>

        {/* Global Announcement Banner */}
        <div className="bg-[#FFF9F6] p-8 rounded-3xl border border-[#C8A49F]/30 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-xl text-[#4D0E13]">
                Website Announcement Banner
              </h3>
              <p className="text-xs text-[#2A0A0D]/60 font-sans mt-0.5">
                Displays a prominent notice at the top of the website
              </p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="announcement"
                checked={form.announcementEnabled}
                onChange={(e) =>
                  setForm({ ...form, announcementEnabled: e.target.checked })
                }
                className="w-4 h-4 rounded text-[#4D0E13]"
              />
              <label
                htmlFor="announcement"
                className="text-xs font-sans font-medium text-[#2A0A0D] cursor-pointer"
              >
                Enable Banner
              </label>
            </div>
          </div>

          <div>
            <textarea
              rows={3}
              value={form.announcementText}
              onChange={(e) =>
                setForm({ ...form, announcementText: e.target.value })
              }
              placeholder="Enter announcement text..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#4D0E13] text-[#FFF9F6] text-xs uppercase tracking-[0.2em] font-medium shadow-xl hover:bg-[#64151C] transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Save All Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
}
