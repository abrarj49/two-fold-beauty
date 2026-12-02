"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Sparkles,
  Package,
  Mail,
  Film,
  TrendingUp,
  MessageCircle,
  Plus,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import {
  adminGetBookings,
  adminGetServices,
  adminGetPackages,
  adminGetContacts,
  adminUpdateBookingStatus,
} from "@/lib/adminApi";

export default function AdminDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingBookings: 0,
    confirmedBookings: 0,
    completedBookings: 0,
    newInquiries: 0,
    activeServices: 0,
    activePackages: 0,
  });
  const [recentBookings, setRecentBookings] = useState<any[]>([]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [bookingsRes, servicesRes, pkgsRes, contactsRes] =
        await Promise.all([
          adminGetBookings(),
          adminGetServices(),
          adminGetPackages(),
          adminGetContacts(),
        ]);

      const bookings = bookingsRes.data || [];
      const services = servicesRes.data || [];
      const packages = pkgsRes.data || [];
      const contacts = contactsRes.data || [];

      setStats({
        totalBookings: bookings.length,
        pendingBookings: bookings.filter((b: any) => b.status === "pending").length,
        confirmedBookings: bookings.filter((b: any) => b.status === "confirmed").length,
        completedBookings: bookings.filter((b: any) => b.status === "completed").length,
        newInquiries: contacts.filter((c: any) => !c.isRead).length,
        activeServices: services.length,
        activePackages: packages.length,
      });

      setRecentBookings(bookings.slice(0, 5));
    } catch (err) {
      console.error("Dashboard error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusChange = async (id: number, newStatus: string) => {
    await adminUpdateBookingStatus(id, newStatus);
    loadData();
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* ─── Metric Cards Grid ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Pending Bookings */}
        <div className="bg-[#FFF9F6] p-6 rounded-2xl border border-[#C8A49F]/30 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-wider text-[#942548] font-sans font-semibold">
              Pending Bookings
            </span>
            <span className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </span>
          </div>
          <p className="font-serif text-4xl text-[#942548] font-light mt-3">
            {stats.pendingBookings}
          </p>
          <p className="text-[11px] text-black font-medium font-sans mt-2">
            Awaiting concierge review
          </p>
          <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full bg-[#C8A49F]/10 -z-0" />
        </div>

        {/* Confirmed Bookings */}
        <div className="bg-[#FFF9F6] p-6 rounded-2xl border border-[#C8A49F]/30 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-wider text-[#942548] font-sans font-semibold">
              Confirmed
            </span>
            <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>
          <p className="font-serif text-4xl text-emerald-900 font-light mt-3">
            {stats.confirmedBookings}
          </p>
          <p className="text-[11px] text-black font-medium font-sans mt-2">
            Scheduled on salon artist calendar
          </p>
        </div>

        {/* New Inquiries */}
        <div className="bg-[#FFF9F6] p-6 rounded-2xl border border-[#C8A49F]/30 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-wider text-[#942548] font-sans font-semibold">
              New Inquiries
            </span>
            <span className="w-8 h-8 rounded-full bg-rose-100 text-[#942548] flex items-center justify-center">
              <Mail className="w-4 h-4" />
            </span>
          </div>
          <p className="font-serif text-4xl text-[#942548] font-light mt-3">
            {stats.newInquiries}
          </p>
          <p className="text-[11px] text-black font-medium font-sans mt-2">
            Messages from contact forms
          </p>
        </div>

        {/* Active Treatments */}
        <div className="bg-[#FFF9F6] p-6 rounded-2xl border border-[#C8A49F]/30 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-wider text-[#942548] font-sans font-semibold">
              Live Services & Pkgs
            </span>
            <span className="w-8 h-8 rounded-full bg-[#942548] text-[#C8A49F] flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </span>
          </div>
          <p className="font-serif text-4xl text-[#942548] font-light mt-3">
            {stats.activeServices}
          </p>
          <p className="text-[11px] text-black font-medium font-sans mt-2">
            {stats.activePackages} signature packages published
          </p>
        </div>
      </div>

      {/* ─── Quick Actions Band ─── */}
      <div className="bg-[#FFF9F6] p-6 rounded-3xl border border-[#C8A49F]/30 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-serif text-xl text-[#942548]">Quick Actions</h3>
          <p className="text-xs text-black font-medium font-sans mt-0.5">
            Instant shortcuts for salon owner updates
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <Link
            href="/admin/services"
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#942548] text-[#FFF9F6] text-xs font-sans font-medium hover:bg-[#64151C] transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Service</span>
          </Link>

          <Link
            href="/admin/reels"
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#C8A49F] text-[#942548] text-xs font-sans font-semibold hover:bg-[#d6b5b1] transition-colors shadow-sm"
          >
            <Film className="w-3.5 h-3.5" />
            <span>Upload Reel</span>
          </Link>

          <a
            href="https://wa.me/971527605106"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-emerald-800 text-white text-xs font-sans font-medium hover:bg-emerald-900 transition-colors shadow-sm"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Open WhatsApp (+971 52 760 5106)</span>
          </a>
        </div>
      </div>

      {/* ─── Recent Bookings Table ─── */}
      <div className="bg-[#FFF9F6] rounded-3xl border border-[#C8A49F]/30 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-[#C8A49F]/20 flex items-center justify-between">
          <div>
            <h3 className="font-serif text-2xl text-[#942548] font-light">
              Recent Appointment Requests
            </h3>
            <p className="text-xs text-black font-medium font-sans mt-0.5">
              Live submissions received through the website booking wizard
            </p>
          </div>

          <Link
            href="/admin/bookings"
            className="text-xs uppercase tracking-wider font-sans font-semibold text-[#942548] hover:underline flex items-center gap-1"
          >
            <span>View All ({stats.totalBookings})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentBookings.length === 0 ? (
          <div className="p-12 text-center text-xs font-sans text-black font-medium">
            No booking requests recorded yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-sans">
              <thead>
                <tr className="border-b border-[#C8A49F]/20 bg-[#FBF1EE]/60 text-[#942548] uppercase tracking-wider text-[10px]">
                  <th className="py-3 px-6">Client</th>
                  <th className="py-3 px-6">Date & Time</th>
                  <th className="py-3 px-6">Location</th>
                  <th className="py-3 px-6">Service / Package</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C8A49F]/15">
                {recentBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-[#FBF1EE]/40 transition-colors">
                    <td className="py-4 px-6 font-medium text-[#2A0A0D]">
                      <div>{b.name}</div>
                      <div className="text-[11px] text-black font-medium font-normal">
                        {b.phone}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-medium text-[#942548]">
                        {b.date || "TBD"}
                      </div>
                      <div className="text-[11px] text-black font-medium">{b.time}</div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-medium">{b.area}</div>
                      <div className="text-[11px] text-black font-medium truncate max-w-[140px]">
                        {b.address || "Standard Villa / Suite"}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-medium text-[#942548]">
                        {b.package || (b.services && b.services[0]) || "Custom Suite Services"}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <select
                        value={b.status}
                        onChange={(e) => handleStatusChange(b.id, e.target.value)}
                        className={`text-[11px] font-sans px-2.5 py-1 rounded-full font-semibold border focus:outline-none cursor-pointer ${
                          b.status === "confirmed"
                            ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                            : b.status === "completed"
                            ? "bg-blue-100 text-blue-800 border-blue-300"
                            : b.status === "cancelled"
                            ? "bg-red-100 text-red-800 border-red-300"
                            : "bg-amber-100 text-amber-800 border-amber-300"
                        }`}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <a
                        href={`https://wa.me/${b.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                          `Hello ${b.name}, thank you for contacting Two Fold Beauty Salon Dubai. Regarding your booking request for ${b.date} at ${b.time}...`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-700 text-white text-[11px] hover:bg-emerald-800 transition-colors shadow-sm"
                      >
                        <MessageCircle className="w-3 h-3" />
                        <span>WhatsApp</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

