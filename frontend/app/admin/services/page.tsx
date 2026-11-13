"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  Search,
  Tag,
  Clock,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import {
  adminGetServices,
  adminGetCategories,
  adminCreateService,
  adminUpdateService,
  adminDeleteService,
} from "@/lib/adminApi";

export default function AdminServicesPage() {
  const [services, setServices] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCat, setSelectedCat] = useState<string>("ALL");
  const [search, setSearch] = useState("");

  // Edit / Create Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState({
    name: "",
    slug: "",
    categorySlug: "makeup",
    shortDescription: "",
    description: "",
    duration: "60 mins",
    priceFrom: 250,
    priceTo: 400,
    currency: "AED",
    badge: "",
    features: "Complimentary lashes, High-pigment formulas, All-day setting",
    isActive: true,
    image: "/media/makeup_service_close_up_shot.webp",
  });

  // Quick Inline Price Editing State (30-second rule)
  const [inlinePriceId, setInlinePriceId] = useState<number | null>(null);
  const [inlinePriceVal, setInlinePriceVal] = useState<number>(0);

  const loadData = async () => {
    setLoading(true);
    try {
      const [svcRes, catRes] = await Promise.all([
        adminGetServices(),
        adminGetCategories(),
      ]);
      if (svcRes.success && svcRes.data) setServices(svcRes.data);
      if (catRes.success && catRes.data) setCategories(catRes.data);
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
      slug: "",
      categorySlug: categories[0]?.slug || "makeup",
      shortDescription: "",
      description: "",
      duration: "60 mins",
      priceFrom: 250,
      priceTo: 400,
      currency: "AED",
      badge: "",
      features: "Complimentary lashes, High-pigment formulas",
      isActive: true,
      image: "/media/hero_beauty_salon_woman_face.webp",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (s: any) => {
    setEditingId(s.id);
    setForm({
      name: s.name,
      slug: s.slug,
      categorySlug: s.categorySlug,
      shortDescription: s.shortDescription || "",
      description: s.description || "",
      duration: s.duration || "60 mins",
      priceFrom: s.priceFrom || 0,
      priceTo: s.priceTo || 0,
      currency: s.currency || "AED",
      badge: s.badge || "",
      features: Array.isArray(s.features) ? s.features.join(", ") : (s.features || ""),
      isActive: s.isActive === 1 || s.isActive === true,
      image: (s.images && s.images[0]) || "/media/makeup_service_close_up_shot.webp",
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      images: [form.image],
      features: form.features.split(",").map((f) => f.trim()).filter(Boolean),
      isActive: form.isActive ? 1 : 0,
    };

    if (editingId) {
      await adminUpdateService(editingId, payload);
    } else {
      await adminCreateService(payload);
    }

    setIsModalOpen(false);
    loadData();
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this service?")) {
      await adminDeleteService(id);
      loadData();
    }
  };

  // Instant Inline Price Save (30-second target)
  const saveInlinePrice = async (service: any) => {
    await adminUpdateService(service.id, {
      ...service,
      priceFrom: inlinePriceVal,
    });
    setInlinePriceId(null);
    loadData();
  };

  const filtered = services.filter((s) => {
    const matchesCat = selectedCat === "ALL" || s.categorySlug === selectedCat;
    const matchesSearch =
      s.name?.toLowerCase().includes(search.toLowerCase()) ||
      s.shortDescription?.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* ─── Top Controls ─── */}
      <div className="bg-[#FFF9F6] p-6 rounded-3xl border border-[#C8A49F]/30 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl text-[#4D0E13]">
            Treatment & Service Catalog ({services.length})
          </h2>
          <p className="text-xs text-[#2A0A0D]/60 font-sans mt-0.5">
            Add new treatments, modify durations, or adjust AED prices instantly
          </p>
        </div>

        <button
          onClick={openNewModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4D0E13] text-[#FFF9F6] text-xs font-sans font-medium hover:bg-[#64151C] transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Service</span>
        </button>
      </div>

      {/* ─── Filter & Search Bar ─── */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedCat("ALL")}
            className={`px-4 py-2 rounded-full text-xs font-sans tracking-wide transition-all shrink-0 ${
              selectedCat === "ALL"
                ? "bg-[#4D0E13] text-white font-medium shadow-sm"
                : "bg-[#FFF9F6] text-[#2A0A0D]/70 border border-[#C8A49F]/30 hover:bg-[#FBF1EE]"
            }`}
          >
            All Categories ({services.length})
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              onClick={() => setSelectedCat(c.slug)}
              className={`px-4 py-2 rounded-full text-xs font-sans tracking-wide transition-all shrink-0 ${
                selectedCat === c.slug
                  ? "bg-[#4D0E13] text-white font-medium shadow-sm"
                  : "bg-[#FFF9F6] text-[#2A0A0D]/70 border border-[#C8A49F]/30 hover:bg-[#FBF1EE]"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[260px]">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search treatments..."
            className="w-full pl-9 pr-4 py-2 rounded-full bg-[#FFF9F6] border border-[#C8A49F]/30 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
          />
          <Search className="w-3.5 h-3.5 text-[#C8A49F] absolute left-3.5 top-3" />
        </div>
      </div>

      {/* ─── Services Table ─── */}
      <div className="bg-[#FFF9F6] rounded-3xl border border-[#C8A49F]/30 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-16 text-center text-xs font-sans text-[#4D0E13]">
            Loading treatment catalog...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-16 text-center text-xs font-sans text-[#2A0A0D]/60">
            No services found matching your criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-sans">
              <thead>
                <tr className="border-b border-[#C8A49F]/20 bg-[#FBF1EE]/60 text-[#4D0E13] uppercase tracking-wider text-[10px]">
                  <th className="py-3 px-6">Service</th>
                  <th className="py-3 px-6">Category</th>
                  <th className="py-3 px-6">Duration</th>
                  <th className="py-3 px-6">Price (AED)</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C8A49F]/15">
                {filtered.map((s) => {
                  const imageSrc =
                    s.images && s.images[0]
                      ? s.images[0].startsWith("/")
                        ? s.images[0]
                        : `/${s.images[0]}`
                      : "/media/makeup_service_close_up_shot.webp";

                  return (
                    <tr key={s.id} className="hover:bg-[#FBF1EE]/40 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-[#C8A49F]/30 shrink-0 bg-black/5">
                            <Image
                              src={imageSrc}
                              alt={s.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <div className="font-medium text-[#2A0A0D] flex items-center gap-2">
                              <span>{s.name}</span>
                              {s.badge && (
                                <span className="text-[9px] uppercase px-2 py-0.5 rounded-full bg-[#4D0E13] text-[#C8A49F] font-semibold">
                                  {s.badge}
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-[#2A0A0D]/60 truncate max-w-xs font-normal">
                              {s.shortDescription || "No short description"}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-6">
                        <span className="px-2.5 py-1 rounded-full bg-[#FBF1EE] text-[#4D0E13] font-medium text-[11px] border border-[#C8A49F]/30 uppercase tracking-wider">
                          {s.categorySlug}
                        </span>
                      </td>

                      <td className="py-4 px-6 text-[#2A0A0D]/70">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#C8A49F]" />
                          {s.duration || "60 mins"}
                        </span>
                      </td>

                      {/* Quick Inline Edit Price (Under 30 Seconds) */}
                      <td className="py-4 px-6">
                        {inlinePriceId === s.id ? (
                          <div className="flex items-center gap-1.5">
                            <input
                              type="number"
                              value={inlinePriceVal}
                              onChange={(e) => setInlinePriceVal(Number(e.target.value))}
                              className="w-20 px-2 py-1 bg-white border border-[#4D0E13] rounded text-xs font-bold text-[#4D0E13]"
                              autoFocus
                            />
                            <button
                              onClick={() => saveInlinePrice(s)}
                              className="p-1 rounded bg-[#4D0E13] text-white hover:bg-[#64151C]"
                              title="Save Price"
                            >
                              <Check className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => setInlinePriceId(null)}
                              className="p-1 rounded bg-gray-200 text-gray-700 hover:bg-gray-300"
                              title="Cancel"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ) : (
                          <div
                            onClick={() => {
                              setInlinePriceId(s.id);
                              setInlinePriceVal(s.priceFrom || 0);
                            }}
                            className="group cursor-pointer flex items-baseline gap-1"
                            title="Click to edit price instantly"
                          >
                            <span className="font-serif text-base font-semibold text-[#4D0E13]">
                              AED {s.priceFrom || 0}
                            </span>
                            <span className="text-[10px] text-[#C8A49F] group-hover:underline">
                              (edit)
                            </span>
                          </div>
                        )}
                      </td>

                      <td className="py-4 px-6">
                        <span
                          className={`text-[10px] uppercase px-2.5 py-0.5 rounded-full font-semibold ${
                            s.isActive
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {s.isActive ? "Active" : "Hidden"}
                        </span>
                      </td>

                      <td className="py-4 px-6 text-right space-x-2">
                        <button
                          onClick={() => openEditModal(s)}
                          title="Edit Service"
                          className="p-1.5 rounded-lg bg-[#FBF1EE] hover:bg-[#C8A49F]/30 text-[#4D0E13] transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(s.id)}
                          title="Delete Service"
                          className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ─── Create / Edit Modal (Under 2 Minutes) ─── */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full bg-[#FFF9F6] rounded-3xl p-8 border border-[#C8A49F]/40 shadow-2xl my-8 space-y-6"
          >
            <div className="flex items-center justify-between border-b pb-4 border-[#C8A49F]/20">
              <h3 className="font-serif text-2xl text-[#4D0E13]">
                {editingId ? "Edit Treatment" : "Add New Treatment"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#FBF1EE] hover:bg-[#C8A49F]/30 flex items-center justify-center text-[#4D0E13]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs font-sans">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                    Service Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      const name = e.target.value;
                      setForm({
                        ...form,
                        name,
                        slug: name
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/(^-|-$)/g, ""),
                      });
                    }}
                    placeholder="e.g. Royal Glow Facial"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                  />
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                    Slug (Auto-generated) *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                    Category *
                  </label>
                  <select
                    value={form.categorySlug}
                    onChange={(e) => setForm({ ...form, categorySlug: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                  >
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                    Starting Price (AED) *
                  </label>
                  <input
                    type="number"
                    required
                    value={form.priceFrom}
                    onChange={(e) => setForm({ ...form, priceFrom: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                  />
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={form.duration}
                    onChange={(e) => setForm({ ...form, duration: e.target.value })}
                    placeholder="e.g. 60 mins"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                  Short Editorial Description
                </label>
                <textarea
                  rows={2}
                  value={form.shortDescription}
                  onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                  placeholder="Bespoke luxury service summary for card preview..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                />
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                  Feature Highlights (comma separated)
                </label>
                <input
                  type="text"
                  value={form.features}
                  onChange={(e) => setForm({ ...form, features: e.target.value })}
                  placeholder="Complimentary trial session, Long-wear waterproof seal, Private artist arrival"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                    Photo URL / Media Path
                  </label>
                  <input
                    type="text"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="/media/hero_beauty_salon_woman_face.webp"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                  />
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold block mb-1">
                    Optional Badge
                  </label>
                  <input
                    type="text"
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    placeholder="e.g. Most Requested, Signature"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  className="w-4 h-4 rounded text-[#4D0E13] focus:ring-[#4D0E13]"
                />
                <label htmlFor="isActive" className="text-xs text-[#2A0A0D] font-medium cursor-pointer">
                  Display this treatment publicly on the website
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
                  {editingId ? "Save Changes" : "Publish Treatment"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

