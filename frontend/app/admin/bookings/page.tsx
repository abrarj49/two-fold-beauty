"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  MessageCircle,
  Trash2,
  Filter,
  CheckCircle2,
  XCircle,
  Eye,
  X,
  Search,
} from "lucide-react";
import {
  adminGetBookings,
  adminUpdateBookingStatus,
  adminDeleteBooking,
} from "@/lib/adminApi";

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<any | null>(null);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await adminGetBookings(filterStatus);
      if (res.success && res.data) {
        setBookings(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [filterStatus]);

  const handleStatusChange = async (id: number, newStatus: string) => {
    await adminUpdateBookingStatus(id, newStatus);
    fetchBookings();
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to permanently remove this booking record?")) {
      await adminDeleteBooking(id);
      if (selectedBooking?.id === id) setSelectedBooking(null);
      fetchBookings();
    }
  };

  const filtered = bookings.filter((b) => {
    const q = searchQuery.toLowerCase();
    return (
      b.name?.toLowerCase().includes(q) ||
      b.phone?.includes(q) ||
      b.area?.toLowerCase().includes(q) ||
      b.package?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* ─── Header & Filters ─── */}
      <div className="bg-[#FFF9F6] p-6 rounded-3xl border border-[#C8A49F]/30 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl text-[#942548]">
            Client Appointments & Reservations
          </h2>
          <p className="text-xs text-black font-medium font-sans mt-0.5">
            Manage incoming beauty session requests across Dubai communities
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap items-center gap-2">
          {["ALL", "PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-sans tracking-wide transition-all ${
                filterStatus === st
                  ? "bg-[#942548] text-[#FFF9F6] font-medium shadow-sm"
                  : "bg-[#FBF1EE] text-black font-medium hover:bg-[#C8A49F]/20"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* ─── Search Bar ─── */}
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search bookings by client name, phone number, or Dubai community..."
          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#FFF9F6] border border-[#C8A49F]/30 text-xs text-[#2A0A0D] placeholder:text-[#2A0A0D]/40 focus:outline-none focus:border-[#942548] shadow-sm"
        />
        <Search className="w-4 h-4 text-[#C8A49F] absolute left-3.5 top-3.5" />
      </div>

      {/* ─── Bookings Table ─── */}
      <div className="bg-[#FFF9F6] rounded-3xl border border-[#C8A49F]/30 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-16 text-center text-xs font-sans text-[#942548]">
            Loading appointments...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-16 text-center text-xs font-sans text-black font-medium">
            No booking requests match your selected filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-sans">
              <thead>
                <tr className="border-b border-[#C8A49F]/20 bg-[#FBF1EE]/60 text-[#942548] uppercase tracking-wider text-[10px]">
                  <th className="py-3 px-6">ID</th>
                  <th className="py-3 px-6">Date & Time</th>
                  <th className="py-3 px-6">Client</th>
                  <th className="py-3 px-6">Community / Area</th>
                  <th className="py-3 px-6">Service / Package</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C8A49F]/15">
                {filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-[#FBF1EE]/40 transition-colors">
                    <td className="py-4 px-6 font-mono text-[11px] text-[#2A0A0D]/50">
                      #{b.id}
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-medium text-[#942548]">{b.date}</div>
                      <div className="text-[11px] text-black font-medium">{b.time}</div>
                    </td>
                    <td className="py-4 px-6 font-medium text-[#2A0A0D]">
                      <div>{b.name}</div>
                      <div className="text-[11px] text-black font-medium font-normal">
                        {b.phone}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-medium">{b.area}</div>
                      <div className="text-[11px] text-black font-medium truncate max-w-[150px]">
                        {b.address || "Standard Villa / Hotel"}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-medium text-[#942548]">
                        {b.package || (b.services && b.services[0]) || "Custom Treatments"}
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
                    <td className="py-4 px-6 text-right space-x-2">
                      <button
                        onClick={() => setSelectedBooking(b)}
                        title="View Full Details"
                        className="p-1.5 rounded-lg bg-[#FBF1EE] hover:bg-[#C8A49F]/30 text-[#942548] transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>

                      <a
                        href={`https://wa.me/${b.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                          `Hello ${b.name}, this is Two Fold Beauty Salon Dubai regarding your appointment request for ${b.date} at ${b.time}...`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open WhatsApp Chat"
                        className="p-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white inline-flex transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                      </a>

                      <button
                        onClick={() => handleDelete(b.id)}
                        title="Delete Record"
                        className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ─── Detail Modal (Screen-fitted with sticky header & footer) ─── */}
      {selectedBooking && (
        <div
          onClick={() => setSelectedBooking(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full bg-[#FFF9F6] rounded-2xl border border-[#C8A49F]/40 shadow-2xl flex flex-col max-h-[90vh] my-auto overflow-hidden"
          >
            {/* Sticky Header */}
            <div className="px-6 py-4.5 border-b border-[#C8A49F]/20 flex items-center justify-between shrink-0 bg-[#FFF9F6]">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#C8A49F] font-sans font-semibold">
                  Appointment #{selectedBooking.id}
                </span>
                <h3 className="font-serif text-2xl text-[#942548]">
                  {selectedBooking.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                className="w-8 h-8 rounded-full bg-[#FBF1EE] hover:bg-[#C8A49F]/30 flex items-center justify-center text-[#942548] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-3 text-xs font-sans flex-1">
              <div className="flex justify-between border-b pb-2 border-current/10">
                <span className="text-[#942548] font-semibold">Phone:</span>
                <span>{selectedBooking.phone}</span>
              </div>
              {selectedBooking.email && (
                <div className="flex justify-between border-b pb-2 border-current/10">
                  <span className="text-[#942548] font-semibold">Email:</span>
                  <span>{selectedBooking.email}</span>
                </div>
              )}
              <div className="flex justify-between border-b pb-2 border-current/10">
                <span className="text-[#942548] font-semibold">Date & Time:</span>
                <span>
                  {selectedBooking.date} at {selectedBooking.time}
                </span>
              </div>
              <div className="flex justify-between border-b pb-2 border-current/10">
                <span className="text-[#942548] font-semibold">Location:</span>
                <span className="text-right">
                  {selectedBooking.area} — {selectedBooking.address || "Standard Villa / Hotel"}
                </span>
              </div>
              <div className="border-b pb-2 border-current/10">
                <span className="text-[#942548] font-semibold block mb-1">
                  Selected Treatments / Package:
                </span>
                <p className="font-serif text-sm text-[#942548]">
                  {selectedBooking.package || "Custom Selection"}
                </p>
                {selectedBooking.services && selectedBooking.services.length > 0 && (
                  <ul className="list-disc list-inside mt-1 text-[#2A0A0D]/75">
                    {selectedBooking.services.map((s: string, idx: number) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ul>
                )}
              </div>
              {selectedBooking.notes && (
                <div>
                  <span className="text-[#942548] font-semibold block mb-1">
                    Client Notes:
                  </span>
                  <p className="italic text-black font-medium bg-[#FBF1EE] p-3 rounded-xl border border-[#C8A49F]/20">
                    {selectedBooking.notes}
                  </p>
                </div>
              )}
            </div>

            {/* Sticky Footer */}
            <div className="px-6 py-4 flex items-center justify-between border-t border-[#C8A49F]/20 shrink-0 bg-[#FFF9F6]">
              <a
                href={`https://wa.me/${selectedBooking.phone.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-700 text-white text-xs font-sans font-medium hover:bg-emerald-800 transition-colors shadow-sm"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Message on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                className="px-5 py-2.5 rounded-full bg-[#942548] text-white text-xs font-sans hover:bg-[#64151C] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

