"use client";

import { useEffect, useState } from "react";
import {
  Film,
  Plus,
  Edit2,
  Trash2,
  X,
} from "lucide-react";
import {
  adminGetReels,
  adminCreateReel,
  adminUpdateReel,
  adminDeleteReel,
} from "@/lib/adminApi";
import { toMediaUrl } from "@/lib/media";
import DirectVideoUploader from "@/components/admin/DirectVideoUploader";

export default function AdminReelsPage() {
  const [reels, setReels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    videoUrl: "",
    isActive: true,
  });

  const loadReels = async () => {
    setLoading(true);
    try {
      const res = await adminGetReels();
      if (res.success && res.data) {
        setReels(res.data.slice(0, 4));
      }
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
    if (reels.length >= 4) {
      alert("Maximum 4 homepage reels allowed. Please edit or delete an existing reel.");
      return;
    }
    setEditingId(null);
    setForm({
      title: `Reel ${reels.length + 1}`,
      videoUrl: "",
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (reel: any) => {
    setEditingId(reel.id);
    setForm({
      title: reel.title || "Reel",
      videoUrl: reel.videoUrl || "",
      isActive: reel.isActive === 1 || reel.isActive === true,
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.videoUrl.trim()) {
      alert("Please upload a reel video (MP4/MOV/WEBM) or paste a video URL.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: form.title.trim() || "Homepage Reel",
        caption: "",
        category: "Atelier",
        posterUrl: "", // Cover image concept removed; keep empty string for DB non-null constraint
        videoUrl: form.videoUrl.trim(),
        views: "",
        isActive: form.isActive ? 1 : 0,
      };

      if (editingId) {
        await adminUpdateReel(editingId, payload);
      } else {
        await adminCreateReel(payload);
      }

      setIsModalOpen(false);
      await loadReels();
    } catch (err) {
      console.error(err);
      alert("Could not save reel. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Remove this reel from your homepage?")) {
      await adminDeleteReel(id);
      loadReels();
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#942548] font-sans font-bold block mb-1">
            HOMEPAGE IPHONE REELS · {reels.length} / 4 SLOTS USED
          </span>
          <h2 className="font-serif text-3xl text-[#942548] font-normal">
            Reels Manager (Max 4)
          </h2>
          <p className="text-xs text-black/70 font-medium font-sans mt-1">
            Upload up to 4 vertical videos directly — no cover image needed. They appear inside the 4 pink iPhones on your homepage.
          </p>
        </div>

        <button
          onClick={openNewModal}
          disabled={reels.length >= 4}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#942548] text-[#FFF9F6] text-xs font-sans font-semibold hover:bg-[#64151C] transition-all shadow-sm disabled:opacity-45 disabled:cursor-not-allowed"
        >
          <Plus className="w-4 h-4" />
          <span>{reels.length >= 4 ? "All 4 Slots Full (Edit Below)" : "Upload New Reel"}</span>
        </button>
      </div>

      {/* 4-Slot Video Grid */}
      {loading ? (
        <div className="py-16 text-center text-xs font-sans text-black/50">
          Loading reels...
        </div>
      ) : reels.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-2xl border border-[#C8A49F]/30 space-y-3">
          <Film className="w-10 h-10 text-[#942548]/40 mx-auto" />
          <p className="font-serif text-xl text-[#942548]">No Reels Uploaded Yet</p>
          <p className="text-xs font-sans text-black/60 max-w-sm mx-auto">
            Click &ldquo;Upload New Reel&rdquo; above to add up to 4 portrait videos for your homepage pink iPhone showcase.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reels.map((reel, idx) => {
            const videoSrc = reel.videoUrl ? toMediaUrl(reel.videoUrl, "") : "";
            return (
              <div
                key={reel.id}
                className="group relative rounded-2xl overflow-hidden bg-[#1e0709] border border-[#C8A49F]/30 shadow-md flex flex-col justify-between"
              >
                <div className="relative aspect-[9/16] w-full overflow-hidden bg-black">
                  {videoSrc ? (
                    <video
                      key={videoSrc}
                      src={videoSrc}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-white/50 text-xs font-sans gap-2 p-4 text-center">
                      <Film className="w-8 h-8 text-[#E8A9BA]/60" />
                      <span>No video uploaded yet</span>
                      <button
                        type="button"
                        onClick={() => openEditModal(reel)}
                        className="mt-1 px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white text-[11px] font-medium"
                      >
                        Upload Video
                      </button>
                    </div>
                  )}

                  {/* Top Slot Label */}
                  <div className="absolute top-3 left-3">
                    <span className="bg-black/65 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] uppercase font-sans font-bold text-[#FDE2E8] border border-white/15">
                      Slot 0{idx + 1}
                    </span>
                  </div>
                </div>

                {/* Action Toolbar */}
                <div className="p-3 bg-[#1e0709] border-t border-white/10 flex items-center justify-between text-xs gap-2">
                  <div className="min-w-0 flex items-center gap-2">
                    <span
                      className={`text-[9px] uppercase px-2 py-0.5 rounded font-semibold shrink-0 ${
                        reel.isActive
                          ? "bg-emerald-950 text-emerald-300 border border-emerald-800"
                          : "bg-gray-800 text-gray-400"
                      }`}
                    >
                      {reel.isActive ? "Live" : "Hidden"}
                    </span>
                    <span className="text-white/85 font-sans text-[11px] truncate">
                      {reel.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => openEditModal(reel)}
                      title="Edit / Replace Video"
                      className="p-1.5 rounded-md bg-white/10 hover:bg-white/25 text-white transition-colors"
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
      )}

      {/* ─── Modal (Screen-fitted, Video Upload Only — No Cover Image) ─── */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full bg-[#FFF9F6] rounded-2xl border border-[#C8A49F]/40 shadow-2xl flex flex-col max-h-[90vh] my-auto overflow-hidden"
          >
            {/* Sticky Modal Header */}
            <div className="px-6 py-4 border-b border-[#C8A49F]/20 flex items-center justify-between shrink-0 bg-[#FFF9F6]">
              <h3 className="font-serif text-xl sm:text-2xl text-[#942548]">
                {editingId ? "Edit Reel Video" : "Upload New Reel Video"}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#FBF1EE] hover:bg-[#C8A49F]/30 flex items-center justify-center text-[#942548] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSave} className="flex-1 flex flex-col overflow-hidden">
              {/* Scrollable Form Body */}
              <div className="p-6 overflow-y-auto space-y-5 text-xs font-sans flex-1">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#942548] font-semibold block mb-1">
                    Reel Label (Admin Reference)
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. Reel 1 — Bridal Glam"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#942548]"
                  />
                </div>

                {/* Direct Video Uploader (MP4 / MOV / WEBM) */}
                <DirectVideoUploader
                  label="Reel Video File"
                  value={form.videoUrl}
                  onChange={(url) => setForm({ ...form, videoUrl: url })}
                  required
                />

                <div className="pt-1 flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="isActiveReel"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                    className="w-4 h-4 rounded text-[#942548]"
                  />
                  <label htmlFor="isActiveReel" className="font-medium text-[#2A0A0D] cursor-pointer">
                    Show this reel on Homepage pink iPhones
                  </label>
                </div>
              </div>

              {/* Sticky Modal Footer */}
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
                  disabled={saving}
                  className="px-6 py-2.5 rounded-full bg-[#942548] text-[#FFF9F6] font-medium hover:bg-[#64151C] transition-colors shadow-sm disabled:opacity-50"
                >
                  {saving ? "Saving..." : editingId ? "Save Reel" : "Publish Reel"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
