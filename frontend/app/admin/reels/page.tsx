"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Film,
  Plus,
  Edit2,
  Trash2,
  Play,
  Sparkles,
  Eye,
  Check,
  X,
} from "lucide-react";
import {
  adminGetReels,
  adminCreateReel,
  adminUpdateReel,
  adminDeleteReel,
} from "@/lib/adminApi";

export default function AdminReelsPage() {
  const [reels, setReels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    title: "",
    caption: "",
    category: "Bridal",
    posterUrl: "/media/glamorous_bridal_makeup_portfolio.webp",
    videoUrl: "",
    views: "15.4K",
    isActive: true,
  });

  const loadReels = async () => {
    setLoading(true);
    try {
      const res = await adminGetReels();
      if (res.success && res.data) setReels(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReels();
  }, []);

  const openNewModal = () => {
    setEditingId(null);
    setForm({
      title: "",
      caption: "",
      category: "Bridal",
      posterUrl: "/media/glamorous_bridal_makeup_portfolio.webp",
      videoUrl: "",
      views: "12.5K",
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (reel: any) => {
    setEditingId(reel.id);
    setForm({
      title: reel.title,
      caption: reel.caption || "",
      category: reel.category || "Bridal",
      posterUrl: reel.posterUrl || "",
      videoUrl: reel.videoUrl || "",
      views: reel.views || "10K",
      isActive: reel.isActive === 1 || reel.isActive === true,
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
      await adminUpdateReel(editingId, payload);
    } else {
      await adminCreateReel(payload);
    }

    setIsModalOpen(false);
    loadReels();
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to remove this reel story?")) {
      await adminDeleteReel(id);
      loadReels();
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* ─── Header ─── */}
      <div className="bg-[#FFF9F6] p-6 rounded-3xl border border-[#C8A49F]/30 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl text-[#4D0E13]">
            Reels & Video Stories ({reels.length})
          </h2>
          <p className="text-xs text-[#2A0A0D]/60 font-sans mt-0.5">
            Manage 9:16 vertical video reels and transformation stories (under 1 min upload)
          </p>
        </div>

        <button
          onClick={openNewModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4D0E13] text-[#FFF9F6] text-xs font-sans font-medium hover:bg-[#64151C] transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Reel</span>
        </button>
      </div>

      {/* ─── 9:16 Reels Grid ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {reels.map((reel) => {
          const posterSrc = reel.posterUrl?.startsWith("/")
            ? reel.posterUrl
            : `/${reel.posterUrl || "media/glamorous_bridal_makeup_portfolio.webp"}`;

          return (
            <div
              key={reel.id}
              className="bg-[#2A0A0D] rounded-3xl overflow-hidden border border-white/10 shadow-lg flex flex-col justify-between group relative"
            >
              <div className="relative aspect-[9/16] w-full overflow-hidden bg-black">
                <Image
                  src={posterSrc}
                  alt={reel.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/40" />

                {/* Top Badge */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10px] uppercase font-sans text-white/90">
                  <span className="bg-black/60 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/15">
                    {reel.category || "Story"}
                  </span>
                  <span className="bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/15 flex items-center gap-1 text-[#C8A49F]">
                    <Sparkles className="w-3 h-3" />
                    {reel.views || "12K"}
                  </span>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h4 className="font-serif text-lg leading-tight line-clamp-1">
                    {reel.title}
                  </h4>
                  <p className="text-[11px] text-white/70 line-clamp-2 mt-1 font-light">
                    {reel.caption}
                  </p>
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="p-3 bg-[#1e0709] border-t border-white/10 flex items-center justify-between text-xs">
                <span
                  className={`text-[9px] uppercase px-2 py-0.5 rounded font-semibold ${
                    reel.isActive
                      ? "bg-emerald-950 text-emerald-300 border border-emerald-800"
                      : "bg-gray-800 text-gray-400"
                  }`}
                >
                  {reel.isActive ? "Live" : "Draft"}
                </span>

                <div className="space-x-1.5">
                  <button
                    onClick={() => openEditModal(reel)}
                    title="Edit Reel"
                    className="p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(reel.id)}
                    title="Delete Reel"
                    className="p-1.5 rounded-md bg-red-950/80 hover:bg-red-900 text-red-200 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ─── Modal ─── */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full bg-[#FFF9F6] rounded-3xl p-8 border border-[#C8A49F]/40 shadow-2xl space-y-6"
          >
            <div className="flex items-center justify-between border-b pb-4 border-[#C8A49F]/20">
              <h3 className="font-serif text-2xl text-[#4D0E13]">
                {editingId ? "Edit Reel Story" : "Upload New Reel (Mobile Ready)"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#FBF1EE] hover:bg-[#C8A49F]/30 flex items-center justify-center text-[#4D0E13]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs font-sans">
              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                  Reel Title *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Royal Bridal Crown Placement"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                  >
                    <option value="Bridal">Bridal</option>
                    <option value="Henna">Henna</option>
                    <option value="Hair">Hair</option>
                    <option value="Makeup">Makeup</option>
                    <option value="Nails">Nails</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                    Simulated Views
                  </label>
                  <input
                    type="text"
                    value={form.views}
                    onChange={(e) => setForm({ ...form, views: e.target.value })}
                    placeholder="e.g. 18.4K"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                  Poster Image Path / URL *
                </label>
                <input
                  type="text"
                  required
                  value={form.posterUrl}
                  onChange={(e) => setForm({ ...form, posterUrl: e.target.value })}
                  placeholder="/media/glamorous_bridal_makeup_portfolio.webp"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                />
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                  Caption / Description
                </label>
                <textarea
                  rows={2}
                  value={form.caption}
                  onChange={(e) => setForm({ ...form, caption: e.target.value })}
                  placeholder="Behind the scenes details of the styling session..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                />
              </div>

              <div className="pt-2 flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isActiveReel"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  className="w-4 h-4 rounded text-[#4D0E13]"
                />
                <label htmlFor="isActiveReel" className="font-medium text-[#2A0A0D] cursor-pointer">
                  Display reel publicly in homepage rail & reels wall
                </label>
              </div>

              <div className="pt-4 border-t border-[#C8A49F]/20 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-[#C8A49F]/50 text-[#4D0E13] hover:bg-[#FBF1EE] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#4D0E13] text-[#FFF9F6] font-medium hover:bg-[#64151C] transition-colors shadow-sm"
                >
                  {editingId ? "Save Changes" : "Publish Reel"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

