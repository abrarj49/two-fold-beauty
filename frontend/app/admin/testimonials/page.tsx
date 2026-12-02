"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  MessageSquare,
  Plus,
  Edit2,
  Trash2,
  Star,
  X,
  Quote,
} from "lucide-react";
import {
  adminGetTestimonials,
  adminCreateTestimonial,
  adminUpdateTestimonial,
  adminDeleteTestimonial,
} from "@/lib/adminApi";
import { toMediaUrl } from "@/lib/media";
import DirectImageUploader from "@/components/admin/DirectImageUploader";

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: "",
    service: "Bridal Makeup & Hair",
    text: "",
    image: "/media/bridal_client_testimonial_portrait.webp",
    rating: 5,
    location: "Dubai, UAE",
    isActive: true,
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await adminGetTestimonials();
      if (res.success && res.data) setTestimonials(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openNewModal = () => {
    setEditingId(null);
    setForm({
      name: "",
      service: "Bridal Makeup & Hair",
      text: "",
      image: "/media/bridal_client_testimonial_portrait.webp",
      rating: 5,
      location: "Dubai, UAE",
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (t: any) => {
    setEditingId(t.id);
    setForm({
      name: t.name,
      service: t.service,
      text: t.text,
      image: t.image || "/media/bridal_client_testimonial_portrait.webp",
      rating: t.rating || 5,
      location: t.location || "Dubai, UAE",
      isActive: t.isActive === 1 || t.isActive === true,
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      isActive: form.isActive ? 1 : 0,
    };

    if (editingId) {
      await adminUpdateTestimonial(editingId, payload);
    } else {
      await adminCreateTestimonial(payload);
    }

    setIsModalOpen(false);
    loadData();
  };

  const handleDelete = async (id: number) => {
    if (confirm("Delete this client review?")) {
      await adminDeleteTestimonial(id);
      loadData();
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* ─── Header ─── */}
      <div className="bg-[#FFF9F6] p-6 rounded-3xl border border-[#C8A49F]/30 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl text-[#942548]">
            Client Testimonials & Words ({testimonials.length})
          </h2>
          <p className="text-xs text-black font-medium font-sans mt-0.5">
            Manage praise and review quotes showcased in the homepage carousel
          </p>
        </div>

        <button
          onClick={openNewModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#942548] text-[#FFF9F6] text-xs font-sans font-medium hover:bg-[#64151C] transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Testimonial</span>
        </button>
      </div>

      {/* ─── Cards Grid ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t) => {
          const imgSrc = toMediaUrl(t.image || "/media/bridal_client_testimonial_portrait.webp");

          return (
            <div
              key={t.id}
              className="bg-[#FFF9F6] p-6 rounded-3xl border border-[#C8A49F]/30 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-3">
                  {[...Array(t.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="font-serif text-base italic text-[#2A0A0D]/85 leading-relaxed mb-6">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#C8A49F]/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#C8A49F]/30 shrink-0">
                    <Image
                      src={imgSrc}
                      alt={t.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-medium text-[#942548]">
                      {t.name}
                    </h4>
                    <span className="text-[10px] text-black font-medium font-sans block">
                      {t.service}
                    </span>
                  </div>
                </div>

                <div className="space-x-1.5">
                  <button
                    onClick={() => openEditModal(t)}
                    title="Edit Review"
                    className="p-1.5 rounded-lg bg-[#FBF1EE] hover:bg-[#C8A49F]/30 text-[#942548] transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(t.id)}
                    title="Delete Review"
                    className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ─── Modal (Screen-fitted with sticky header & footer) ─── */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full bg-[#FFF9F6] rounded-2xl border border-[#C8A49F]/40 shadow-2xl flex flex-col max-h-[90vh] my-auto overflow-hidden"
          >
            {/* Sticky Header */}
            <div className="px-6 py-4.5 border-b border-[#C8A49F]/20 flex items-center justify-between shrink-0 bg-[#FFF9F6]">
              <h3 className="font-serif text-2xl text-[#942548]">
                {editingId ? "Edit Review" : "Add Client Review"}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#FBF1EE] hover:bg-[#C8A49F]/30 flex items-center justify-center text-[#942548] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex-1 flex flex-col overflow-hidden">
              {/* Scrollable Body */}
              <div className="p-6 overflow-y-auto space-y-4 text-xs font-sans flex-1">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#942548] font-semibold block mb-1">
                      Client Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Fatima Al-Hashimi"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#942548]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#942548] font-semibold block mb-1">
                      Service Rendered *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      placeholder="e.g. Bridal Makeup & Hair Couture"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#942548]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#942548] font-semibold block mb-1">
                    Client Quote / Review *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={form.text}
                    onChange={(e) => setForm({ ...form, text: e.target.value })}
                    placeholder="Two Fold Beauty made my wedding day absolutely flawless..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#942548]"
                  />
                </div>

                <div>
                  <DirectImageUploader
                    label="Client Portrait Photograph"
                    value={form.image}
                    onChange={(url) => setForm({ ...form, image: url })}
                    aspectRatio="square"
                    helperText="Select or drag client portrait photograph from your device."
                  />
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#942548] font-semibold block mb-1">
                    Rating (1-5 Stars)
                  </label>
                  <select
                    value={form.rating}
                    onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#942548]"
                  >
                    <option value={5}>5 Stars (★★★★★)</option>
                    <option value={4}>4 Stars (★★★★☆)</option>
                    <option value={3}>3 Stars (★★★☆☆)</option>
                  </select>
                </div>
              </div>

              {/* Sticky Footer */}
              <div className="px-6 py-4 border-t border-[#C8A49F]/20 flex items-center justify-end gap-3 shrink-0 bg-[#FFF9F6]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-[#C8A49F]/50 text-[#942548] hover:bg-[#FBF1EE] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#942548] text-[#FFF9F6] font-medium hover:bg-[#64151C] transition-colors shadow-sm"
                >
                  {editingId ? "Save Review" : "Publish Review"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

