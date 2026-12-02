"use client";

import { useEffect, useState } from "react";
import {
  Mail,
  Phone,
  MessageCircle,
  CheckCircle2,
  Clock,
  User,
  Users,
} from "lucide-react";
import {
  adminGetContacts,
  adminMarkContactRead,
  adminGetSubscribers,
} from "@/lib/adminApi";

export default function AdminInquiriesPage() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"contacts" | "subscribers">("contacts");

  const loadData = async () => {
    setLoading(true);
    try {
      const [cRes, sRes] = await Promise.all([
        adminGetContacts(),
        adminGetSubscribers(),
      ]);
      if (cRes.success && cRes.data) setContacts(cRes.data);
      if (sRes.success && sRes.data) setSubscribers(sRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleMarkRead = async (id: number) => {
    await adminMarkContactRead(id);
    loadData();
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* ─── Header ─── */}
      <div className="bg-[#FFF9F6] p-6 rounded-3xl border border-[#C8A49F]/30 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl text-[#942548]">
            Client Inquiries & Newsletter Leads
          </h2>
          <p className="text-xs text-black font-medium font-sans mt-0.5">
            Manage incoming contact queries and seasonal journal email subscribers
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 bg-[#FBF1EE] p-1.5 rounded-full border border-[#C8A49F]/30">
          <button
            onClick={() => setActiveTab("contacts")}
            className={`px-4 py-1.5 rounded-full text-xs font-sans tracking-wide transition-all ${
              activeTab === "contacts"
                ? "bg-[#942548] text-[#FFF9F6] font-medium shadow-sm"
                : "text-black font-medium hover:text-[#942548]"
            }`}
          >
            Inquiries ({contacts.length})
          </button>
          <button
            onClick={() => setActiveTab("subscribers")}
            className={`px-4 py-1.5 rounded-full text-xs font-sans tracking-wide transition-all ${
              activeTab === "subscribers"
                ? "bg-[#942548] text-[#FFF9F6] font-medium shadow-sm"
                : "text-black font-medium hover:text-[#942548]"
            }`}
          >
            Subscribers ({subscribers.length})
          </button>
        </div>
      </div>

      {/* ─── Contacts Table ─── */}
      {activeTab === "contacts" && (
        <div className="bg-[#FFF9F6] rounded-3xl border border-[#C8A49F]/30 shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-16 text-center text-xs font-sans text-[#942548]">
              Loading inquiries...
            </div>
          ) : contacts.length === 0 ? (
            <div className="p-16 text-center text-xs font-sans text-black font-medium">
              No inquiries received yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-sans">
                <thead>
                  <tr className="border-b border-[#C8A49F]/20 bg-[#FBF1EE]/60 text-[#942548] uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-6">Sender</th>
                    <th className="py-3 px-6">Service</th>
                    <th className="py-3 px-6">Message</th>
                    <th className="py-3 px-6">Status</th>
                    <th className="py-3 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C8A49F]/15">
                  {contacts.map((c) => (
                    <tr
                      key={c.id}
                      className={`hover:bg-[#FBF1EE]/40 transition-colors ${
                        !c.isRead ? "bg-amber-50/40 font-medium" : ""
                      }`}
                    >
                      <td className="py-4 px-6">
                        <div className="text-[#2A0A0D]">{c.name}</div>
                        <div className="text-[11px] text-black font-medium">{c.phone}</div>
                        {c.email && (
                          <div className="text-[11px] text-[#2A0A0D]/40">{c.email}</div>
                        )}
                      </td>
                      <td className="py-4 px-6 text-[#942548]">
                        {c.service || "General Inquiry"}
                      </td>
                      <td className="py-4 px-6 text-black font-medium max-w-md">
                        <p className="line-clamp-2">{c.message}</p>
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`text-[10px] uppercase px-2 py-0.5 rounded-full font-semibold ${
                            c.isRead
                              ? "bg-gray-100 text-gray-600"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {c.isRead ? "Read" : "New"}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right space-x-2">
                        {!c.isRead && (
                          <button
                            onClick={() => handleMarkRead(c.id)}
                            title="Mark as Read"
                            className="p-1.5 rounded-lg bg-[#FBF1EE] hover:bg-[#C8A49F]/30 text-[#942548]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <a
                          href={`https://wa.me/${c.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                            `Hello ${c.name}, thank you for reaching out to Two Fold Beauty Salon Dubai...`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 p-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ─── Subscribers Table ─── */}
      {activeTab === "subscribers" && (
        <div className="bg-[#FFF9F6] rounded-3xl border border-[#C8A49F]/30 shadow-sm overflow-hidden">
          {subscribers.length === 0 ? (
            <div className="p-16 text-center text-xs font-sans text-black font-medium">
              No newsletter subscribers recorded yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-sans">
                <thead>
                  <tr className="border-b border-[#C8A49F]/20 bg-[#FBF1EE]/60 text-[#942548] uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-6">Email Address</th>
                    <th className="py-3 px-6">Subscribed At</th>
                    <th className="py-3 px-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C8A49F]/15">
                  {subscribers.map((s) => (
                    <tr key={s.id} className="hover:bg-[#FBF1EE]/40 transition-colors">
                      <td className="py-4 px-6 font-medium text-[#2A0A0D]">
                        {s.email}
                      </td>
                      <td className="py-4 px-6 text-black font-medium">
                        {s.createdAt ? new Date(s.createdAt).toLocaleDateString() : "2026"}
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-[10px] uppercase px-2 py-0.5 rounded-full font-semibold bg-emerald-100 text-emerald-800">
                          Active
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

