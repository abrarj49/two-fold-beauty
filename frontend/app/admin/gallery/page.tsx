"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Image as ImageIcon,
  Plus,
  Trash2,
  X,
  Check,
  Tag,
} from "lucide-react";
import {
  adminGetGallery,
  adminCreateGalleryItem,
  adminDeleteGalleryItem,
} from "@/lib/adminApi";
import { toMediaUrl } from "@/lib/media";
import DirectImageUploader from "@/components/admin/DirectImageUploader";

export default function AdminGalleryPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCat, setSelectedCat] = useState("ALL");

  const [form, setForm] = useState({
    title: "",
    caption: "",
    category: "Makeup",
    image: "",
  });

  const loadGallery = async () => {
    setLoading(true);
    try {
      const res = await adminGetGallery();
      if (res.success && res.data) setItems(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGallery();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await adminCreateGalleryItem(form);
    setIsModalOpen(false);
    setForm({
      title: "",
      caption: "",
      category: "Makeup",
      image: "",
    });
    loadGallery();
  };

  const handleDelete = async (id: number) => {
    if (confirm("Remove this portfolio photograph?")) {
      await adminDeleteGalleryItem(id);
      loadGallery();
    }
  };

  const filtered = items.filter(
    (item) => selectedCat === "ALL" || item.category === selectedCat
  );

  const categories = ["ALL", "Makeup", "Hair", "Henna", "Pedicure & Manicure", "Studio"];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* ─── Header ─── */}
      <div className="bg-[#FFF9F6] p-6 rounded-3xl border border-[#C8A49F]/30 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl text-[#942548]">
            Visual Anthology & Portfolio ({items.length})
          </h2>
          <p className="text-xs text-black font-medium font-sans mt-0.5">
            Manage photography exhibited on the main gallery wall
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#942548] text-[#FFF9F6] text-xs font-sans font-medium hover:bg-[#64151C] transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Photo</span>
        </button>
      </div>

      {/* ─── Filter Tabs ─── */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setSelectedCat(c)}
            className={`px-4 py-2 rounded-full text-xs font-sans tracking-wide transition-all ${selectedCat === c
              ? "bg-[#942548] text-white font-medium shadow-sm"
              : "bg-[#FFF9F6] text-black font-medium border border-[#C8A49F]/30 hover:bg-[#FBF1EE]"
              }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* ─── Gallery Grid ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((item) => {
          const imgSrc = toMediaUrl(item.image || "/media/hero_beauty_salon_woman_face.webp");

          return (
            <div
              key={item.id}
              className="bg-[#FFF9F6] rounded-2xl overflow-hidden border border-[#C8A49F]/30 shadow-sm flex flex-col justify-between group"
            >
              <div className="relative aspect-[4/5] bg-black/5 overflow-hidden">
                <Image
                  src={imgSrc}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-sm text-white px-2.5 py-0.5 rounded-full text-[10px] uppercase font-sans tracking-wider">
                  {item.category}
                </div>
              </div>

              <div className="p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-sm text-[#942548] font-medium leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-black font-medium font-sans line-clamp-1 mt-0.5">
                    {item.caption}
                  </p>
                </div>

                <button
                  onClick={() => handleDelete(item.id)}
                  title="Remove Photo"
                  className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 transition-colors ml-2 shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* ─── Add Photo Modal (Screen-fitted with sticky header & footer) ─── */}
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
                Add Photo to Anthology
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
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#942548] font-semibold block mb-1">
                    Title / Subject *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. Royal Arabic Henna Garland"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#942548]"
                  />
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#942548] font-semibold block mb-1">
                    Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#942548]"
                  >
                    <option value="Makeup">Makeup</option>
                    <option value="Hair">Hair</option>
                    <option value="Henna">Henna</option>
                    <option value="Pedicure & Manicure">Pedicure & Manicure</option>
                    <option value="Studio">Studio</option>
                  </select>
                </div>

                <div>
                  <DirectImageUploader
                    label="Portfolio Photograph"
                    value={form.image}
                    onChange={(url) => setForm({ ...form, image: url })}
                    required
                    aspectRatio="portrait"
                    helperText="Select or drag a beauty transformation photograph from your device."
                  />
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#942548] font-semibold block mb-1">
                    Caption
                  </label>
                  <textarea
                    rows={2}
                    value={form.caption}
                    onChange={(e) => setForm({ ...form, caption: e.target.value })}
                    placeholder="Artistry description displayed in lightbox..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#942548]"
                  />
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
                  Add Photo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

