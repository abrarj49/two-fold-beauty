"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import {
  UploadCloud,
  Copy,
  Check,
  Trash2,
  FileImage,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import {
  adminGetMedia,
  adminUploadFiles,
  adminDeleteMedia,
} from "@/lib/adminApi";

// Pre-seeded brand media library from Rora scraping
const defaultAssets = [
  { id: "hero-1", name: "hero_beauty_salon_woman_face.webp", url: "/media/hero_beauty_salon_woman_face.webp", sizeKB: 145 },
  { id: "bridal-1", name: "luxury_bridal_makeup_application_hero.webp", url: "/media/luxury_bridal_makeup_application_hero.webp", sizeKB: 69 },
  { id: "bridal-2", name: "glamorous_bridal_makeup_portfolio.webp", url: "/media/glamorous_bridal_makeup_portfolio.webp", sizeKB: 88 },
  { id: "henna-1", name: "arabic_bridal_henna_design.webp", url: "/media/arabic_bridal_henna_design.webp", sizeKB: 92 },
  { id: "hair-1", name: "bridal_updo_hairstyle_portfolio.webp", url: "/media/bridal_updo_hairstyle_portfolio.webp", sizeKB: 110 },
  { id: "nails-1", name: "nails_manicure_pedicure_hero.webp", url: "/media/nails_manicure_pedicure_hero.webp", sizeKB: 115 },
  { id: "facial-1", name: "facial_treatment_home_spa_hero.webp", url: "/media/facial_treatment_home_spa_hero.webp", sizeKB: 115 },
  { id: "waxing-1", name: "waxing_home_service_hero.webp", url: "/media/waxing_home_service_hero.webp", sizeKB: 273 },
  { id: "party-1", name: "dramatic_party_makeup.webp", url: "/media/dramatic_party_makeup.webp", sizeKB: 84 },
  { id: "kids-1", name: "kids_party_hairstyling_service.webp", url: "/media/kids_party_hairstyling_service.webp", sizeKB: 104 },
  { id: "editorial-1", name: "close_up_editorial.webp", url: "/media/close_up_editorial.webp", sizeKB: 123 },
  { id: "test-1", name: "bridal_client_testimonial_portrait.webp", url: "/media/bridal_client_testimonial_portrait.webp", sizeKB: 65 },
];

export default function AdminMediaPage() {
  const [uploadedMedia, setUploadedMedia] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadMedia = async () => {
    try {
      const res = await adminGetMedia();
      if (res.success && res.data) {
        setUploadedMedia(res.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadMedia();
  }, []);

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2500);
  };

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setLoading(true);

    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append("files", files[i]);
    }

    try {
      await adminUploadFiles(formData);
      await loadMedia();
    } catch (err) {
      console.error("Upload error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number | string) => {
    if (confirm("Delete this uploaded asset?")) {
      await adminDeleteMedia(id);
      loadMedia();
    }
  };

  const allAssets = [
    ...uploadedMedia.map((m) => ({
      id: m.id,
      name: m.originalName || m.filename,
      url: m.url || `/uploads/${m.filename}`,
      sizeKB: Math.round((m.size || 0) / 1024),
      isCustom: true,
    })),
    ...defaultAssets.map((d) => ({ ...d, isCustom: false })),
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* ─── Header ─── */}
      <div className="bg-[#FFF9F6] p-6 rounded-3xl border border-[#C8A49F]/30 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl text-[#4D0E13]">
            Salon Media Library ({allAssets.length} assets)
          </h2>
          <p className="text-xs text-[#2A0A0D]/60 font-sans mt-0.5">
            Upload high-resolution photography, copy asset URLs, and attach them to services or stories
          </p>
        </div>

        <button
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4D0E13] text-[#FFF9F6] text-xs font-sans font-medium hover:bg-[#64151C] transition-all shadow-sm"
        >
          <UploadCloud className="w-4 h-4" />
          <span>Upload Image Files</span>
        </button>
      </div>

      {/* ─── Drag & Drop Upload Zone ─── */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => fileInputRef.current?.click()}
        className={`p-10 border-2 border-dashed rounded-3xl text-center cursor-pointer transition-all ${
          dragActive
            ? "border-[#4D0E13] bg-[#FBF1EE]"
            : "border-[#C8A49F]/50 bg-[#FFF9F6] hover:bg-[#FBF1EE]/60"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,video/*"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />

        <div className="w-14 h-14 rounded-full bg-[#FBF1EE] border border-[#C8A49F]/40 flex items-center justify-center mx-auto text-[#4D0E13] mb-3">
          <UploadCloud className="w-7 h-7" />
        </div>

        <h4 className="font-serif text-lg text-[#4D0E13]">
          {loading ? "Uploading files to Two Fold storage..." : "Drag & drop photos or reels here"}
        </h4>
        <p className="text-xs text-[#2A0A0D]/60 font-sans mt-1">
          Supports WebP, JPEG, PNG, MP4 up to 25MB per file
        </p>
      </div>

      {/* ─── Media Grid ─── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {allAssets.map((asset) => (
          <div
            key={asset.id}
            className="bg-[#FFF9F6] rounded-2xl overflow-hidden border border-[#C8A49F]/30 shadow-sm flex flex-col justify-between group"
          >
            <div className="relative aspect-square bg-black/5 overflow-hidden">
              <Image
                src={asset.url}
                alt={asset.name}
                fill
                sizes="(max-width: 640px) 50vw, 20vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-[9px] px-2 py-0.5 rounded font-mono">
                {asset.sizeKB} KB
              </div>
            </div>

            <div className="p-3 space-y-2">
              <p
                title={asset.name}
                className="text-[11px] font-sans font-medium text-[#2A0A0D] truncate"
              >
                {asset.name}
              </p>

              <div className="flex items-center justify-between pt-1 border-t border-[#C8A49F]/15">
                <button
                  onClick={() => handleCopy(asset.url)}
                  title="Copy relative image URL for services"
                  className={`inline-flex items-center gap-1 text-[10px] uppercase font-sans font-semibold px-2 py-1 rounded transition-colors ${
                    copiedUrl === asset.url
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-[#FBF1EE] text-[#4D0E13] hover:bg-[#C8A49F]/30"
                  }`}
                >
                  {copiedUrl === asset.url ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy URL</span>
                    </>
                  )}
                </button>

                {asset.isCustom && (
                  <button
                    onClick={() => handleDelete(asset.id)}
                    title="Delete uploaded file"
                    className="p-1 rounded text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

