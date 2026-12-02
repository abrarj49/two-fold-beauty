"use client";

import { useEffect, useState } from "react";
import {
  Package,
  Plus,
  Edit2,
  Trash2,
  Star,
  Check,
  X,
} from "lucide-react";
import {
  adminGetPackages,
  adminCreatePackage,
  adminUpdatePackage,
  adminDeletePackage,
} from "@/lib/adminApi";

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    price: 1500,
    popular: false,
    features: "Full bridal makeup, Hairstyling with trial, Henna ceremony, Faux lashes",
    isActive: true,
  });

  const loadPackages = async () => {
    setLoading(true);
    try {
      const res = await adminGetPackages();
      if (res.success && res.data) setPackages(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPackages();
  }, []);

  const openNewModal = () => {
    setEditingId(null);
    setForm({
      name: "",
      slug: "",
      description: "",
      price: 1500,
      popular: false,
      features: "Full bridal makeup, Hairstyling with trial, Henna ceremony, Faux lashes",
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (pkg: any) => {
    setEditingId(pkg.id);
    setForm({
      name: pkg.name,
      slug: pkg.slug,
      description: pkg.description || "",
      price: pkg.price,
      popular: Boolean(pkg.popular),
      features: Array.isArray(pkg.features) ? pkg.features.join(", ") : (pkg.features || ""),
      isActive: pkg.isActive === 1 || pkg.isActive === true,
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      features: form.features.split(",").map((f) => f.trim()).filter(Boolean),
      popular: form.popular ? 1 : 0,
      isActive: form.isActive ? 1 : 0,
    };

    if (editingId) {
      await adminUpdatePackage(editingId, payload);
    } else {
      await adminCreatePackage(payload);
    }

    setIsModalOpen(false);
    loadPackages();
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this package?")) {
      await adminDeletePackage(id);
      loadPackages();
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* ─── Header ─── */}
      <div className="bg-[#FFF9F6] p-6 rounded-3xl border border-[#C8A49F]/30 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl text-[#942548]">
            Curated Packages & Bundles ({packages.length})
          </h2>
          <p className="text-xs text-black font-medium font-sans mt-0.5">
            Configure all-inclusive bridal and celebration packages displayed on the public site
          </p>
        </div>

        <button
          onClick={openNewModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#942548] text-[#FFF9F6] text-xs font-sans font-medium hover:bg-[#64151C] transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Package</span>
        </button>
      </div>

      {/* ─── Package Cards Grid ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map((pkg) => {
          const featuresList: string[] = Array.isArray(pkg.features)
            ? pkg.features
            : typeof pkg.features === "string"
              ? pkg.features.split(",")
              : [];

          return (
            <div
              key={pkg.id}
              className={`p-6 rounded-3xl border transition-all flex flex-col justify-between ${pkg.popular
                ? "bg-[#942548] text-[#FFF9F6] border-[#C8A49F]"
                : "bg-[#FFF9F6] text-[#2A0A0D] border-[#C8A49F]/30"
                }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    {pkg.popular && (
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase font-sans font-bold text-[#C8A49F] mb-1">
                        <Star className="w-3 h-3 fill-current" />
                        Most Requested
                      </span>
                    )}
                    <h3 className="font-serif text-2xl font-normal leading-snug">
                      {pkg.name}
                    </h3>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] uppercase font-sans tracking-wider block opacity-75">
                      AED
                    </span>
                    <span className="font-serif text-3xl font-medium">
                      {pkg.price.toLocaleString()}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 py-4 border-y border-current/15 text-xs font-sans font-light">
                  {featuresList.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#C8A49F] shrink-0 mt-0.5" />
                      <span className="opacity-90">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <span
                  className={`text-[10px] uppercase px-2.5 py-0.5 rounded-full font-semibold ${pkg.isActive
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-gray-100 text-gray-600"
                    }`}
                >
                  {pkg.isActive ? "Published" : "Hidden"}
                </span>

                <div className="space-x-2">
                  <button
                    onClick={() => openEditModal(pkg)}
                    title="Edit Package"
                    className="p-1.5 rounded-lg bg-black/10 hover:bg-black/20 text-current transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(pkg.id)}
                    title="Delete Package"
                    className="p-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 transition-colors"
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
            className="relative max-w-xl w-full bg-[#FFF9F6] rounded-2xl border border-[#C8A49F]/40 shadow-2xl flex flex-col max-h-[90vh] my-auto overflow-hidden"
          >
            {/* Sticky Header */}
            <div className="px-6 py-4.5 border-b border-[#C8A49F]/20 flex items-center justify-between shrink-0 bg-[#FFF9F6]">
              <h3 className="font-serif text-2xl text-[#942548]">
                {editingId ? "Edit Package" : "Create New Package"}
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#942548] font-semibold block mb-1">
                      Package Name *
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
                      placeholder="e.g. Desert Sunset Bridal"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#942548]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#942548] font-semibold block mb-1">
                      Price (AED) *
                    </label>
                    <input
                      type="number"
                      required
                      value={form.price}
                      onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#942548]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#942548] font-semibold block mb-1">
                    Features (comma separated)
                  </label>
                  <textarea
                    rows={3}
                    value={form.features}
                    onChange={(e) => setForm({ ...form, features: e.target.value })}
                    placeholder="Bridal makeup, Hairstyling, Henna, Trial session, Lashes included"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-[#2A0A0D] focus:outline-none focus:border-[#942548]"
                  />
                </div>

                <div className="pt-2 space-y-2">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="popular"
                      checked={form.popular}
                      onChange={(e) => setForm({ ...form, popular: e.target.checked })}
                      className="w-4 h-4 rounded text-[#942548]"
                    />
                    <label htmlFor="popular" className="font-medium text-[#2A0A0D] cursor-pointer">
                      Mark as &quot;Most Requested&quot; (highlighted dark card with badge)
                    </label>
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="isActive"
                      checked={form.isActive}
                      onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                      className="w-4 h-4 rounded text-[#942548]"
                    />
                    <label htmlFor="isActive" className="font-medium text-[#2A0A0D] cursor-pointer">
                      Published on website
                    </label>
                  </div>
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
                  {editingId ? "Save Changes" : "Create Package"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

