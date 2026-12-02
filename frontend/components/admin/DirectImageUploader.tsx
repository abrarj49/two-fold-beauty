"use client";

import { useState, useRef, ChangeEvent, DragEvent } from "react";
import Image from "next/image";
import {
  UploadCloud,
  Image as ImageIcon,
  Trash2,
  RefreshCw,
  FolderOpen,
  X,
  Check,
  Link as LinkIcon,
  Loader2,
} from "lucide-react";
import { adminUploadFiles, adminGetMedia } from "@/lib/adminApi";
import { toMediaUrl } from "@/lib/media";

// Pre-seeded brand media library assets for instant selection
const DEFAULT_CURATED_ASSETS = [
  { id: "bridal-1", name: "Luxury Bridal Application", url: "/media/luxury_bridal_makeup_application_hero.webp", category: "Bridal" },
  { id: "bridal-2", name: "Glamorous Bridal Portfolio", url: "/media/glamorous_bridal_makeup_portfolio.webp", category: "Bridal" },
  { id: "bridal-3", name: "Rose Gold Bridal", url: "/media/rose_gold_bridal_portfolio.webp", category: "Bridal" },
  { id: "bridal-4", name: "Natural Elegant Bridal", url: "/media/natural_elegant_bridal_makeup.webp", category: "Bridal" },
  { id: "henna-1", name: "Arabic Bridal Henna", url: "/media/arabic_bridal_henna_design.webp", category: "Henna" },
  { id: "henna-2", name: "Intricate Arabic Henna", url: "/media/intricate_arabic_henna_design.webp", category: "Henna" },
  { id: "henna-3", name: "Indian Bridal Henna", url: "/media/indian_bridal_henna_portfolio.webp", category: "Henna" },
  { id: "henna-4", name: "Henna Feet Design", url: "/media/henna_feet_design_portfolio.webp", category: "Henna" },
  { id: "hair-1", name: "Bridal Updo Hairstyle", url: "/media/bridal_updo_hairstyle_portfolio.webp", category: "Hair" },
  { id: "hair-2", name: "Elaborate Bridal Hairstyle", url: "/media/elaborate_bridal_hairstyle.webp", category: "Hair" },
  { id: "hair-3", name: "Curls Portfolio", url: "/media/curls_hairstyle_portfolio_shot.webp", category: "Hair" },
  { id: "makeup-1", name: "Natural Makeup Portfolio", url: "/media/natural_makeup_portfolio_shot.webp", category: "Makeup" },
  { id: "makeup-2", name: "Dramatic Party Makeup", url: "/media/dramatic_party_makeup.webp", category: "Makeup" },
  { id: "makeup-3", name: "Gold Party Makeup", url: "/media/gold_party_makeup_portfolio.webp", category: "Makeup" },
  { id: "makeup-4", name: "Side Profile Glitter", url: "/media/side_profile_glitter_makeup.webp", category: "Makeup" },
  { id: "nails-1", name: "Manicure & Pedicure", url: "/media/nails_manicure_pedicure_hero.webp", category: "Nails" },
  { id: "facial-1", name: "Facial Treatment Spa", url: "/media/facial_treatment_home_spa_hero.webp", category: "Spa" },
  { id: "waxing-1", name: "Waxing Service", url: "/media/waxing_home_service_hero.webp", category: "Spa" },
  { id: "kids-1", name: "Kids Beauty Pamper", url: "/media/kids_beauty_pamper_hero.webp", category: "Hair" },
  { id: "studio-1", name: "Salon Ambiance Interior", url: "/media/salon_ambiance_interior_shot.webp", category: "Studio" },
  { id: "editorial-1", name: "Close Up Editorial", url: "/media/close_up_editorial.webp", category: "Editorial" },
];

interface DirectImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  helperText?: string;
  required?: boolean;
  aspectRatio?: "portrait" | "landscape" | "square" | "banner";
}

export default function DirectImageUploader({
  value,
  onChange,
  label = "Upload Image",
  helperText = "PNG, JPG, WEBP up to 10MB. Drag & drop or browse from your device.",
  required = false,
  aspectRatio = "portrait",
}: DirectImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [showLibraryModal, setShowLibraryModal] = useState(false);
  const [showManualUrl, setShowManualUrl] = useState(false);
  const [libraryFilter, setLibraryFilter] = useState("ALL");
  const [serverMedia, setServerMedia] = useState<any[]>([]);
  const [isLoadingLibrary, setIsLoadingLibrary] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Determine preview URL safely
  const previewUrl = value ? toMediaUrl(value) : "";

  // Handle file selection from local system
  const processFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file (PNG, JPG, WEBP, etc.)");
      return;
    }

    setIsUploading(true);

    // Read immediately as base64 for instant feedback
    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64Url = e.target?.result as string;

      // Try uploading to backend API
      try {
        const formData = new FormData();
        formData.append("files", file);
        const res = await adminUploadFiles(formData);

        if (res && res.success && res.data && res.data.length > 0) {
          const uploadedUrl = res.data[0].url || `/uploads/${res.data[0].filename}`;
          onChange(uploadedUrl);
        } else {
          // If server upload returned no data, fallback to base64
          onChange(base64Url);
        }
      } catch (err) {
        console.warn("Direct server upload fallback to base64 data URI:", err);
        onChange(base64Url);
      } finally {
        setIsUploading(false);
      }
    };

    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleOpenLibrary = async () => {
    setShowLibraryModal(true);
    setIsLoadingLibrary(true);
    try {
      const res = await adminGetMedia();
      if (res && res.success && res.data) {
        setServerMedia(res.data);
      }
    } catch (e) {
      console.warn("Could not fetch remote media library:", e);
    } finally {
      setIsLoadingLibrary(false);
    }
  };

  // Combine server uploaded media + curated assets
  const allLibraryAssets = [
    ...serverMedia.map((m) => ({
      id: `server-${m.id}`,
      name: m.alt || m.filename || "Uploaded Asset",
      url: m.url || `/uploads/${m.filename}`,
      category: m.folder || "Uploads",
    })),
    ...DEFAULT_CURATED_ASSETS,
  ];

  const filteredLibrary = allLibraryAssets.filter(
    (item) => libraryFilter === "ALL" || item.category.toLowerCase() === libraryFilter.toLowerCase()
  );

  const aspectClass =
    aspectRatio === "portrait"
      ? "aspect-[4/5]"
      : aspectRatio === "landscape"
        ? "aspect-[16/9]"
        : aspectRatio === "banner"
          ? "aspect-[21/9]"
          : "aspect-square";

  return (
    <div className="space-y-2">
      {/* Label and actions header */}
      <div className="flex items-center justify-between">
        <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-semibold flex items-center gap-1.5">
          <ImageIcon className="w-3.5 h-3.5 text-[#8A3A42]" />
          <span>{label}</span>
          {required && <span className="text-red-500 font-bold">*</span>}
        </label>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleOpenLibrary}
            className="text-[11px] font-sans text-[#4D0E13] hover:text-[#2A0A0D] flex items-center gap-1 bg-[#FBF1EE] hover:bg-[#F3E3DF] px-2.5 py-1 rounded-full border border-[#C8A49F]/40 transition-colors"
          >
            <FolderOpen className="w-3 h-3 text-[#8A3A42]" />
            <span>Choose from Media Library</span>
          </button>

          <button
            type="button"
            onClick={() => setShowManualUrl(!showManualUrl)}
            className="text-[11px] font-sans text-[#2A0A0D]/60 hover:text-[#4D0E13] flex items-center gap-1 px-1 transition-colors"
            title="Toggle URL Input"
          >
            <LinkIcon className="w-3 h-3" />
            <span className="hidden sm:inline">{showManualUrl ? "Hide URL" : "Custom URL"}</span>
          </button>
        </div>
      </div>

      {/* Hidden native file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Main Upload / Preview Area */}
      {previewUrl ? (
        <div className="relative group rounded-2xl overflow-hidden border border-[#C8A49F]/50 bg-[#FBF1EE] p-3 shadow-inner">
          <div className={`relative ${aspectClass} max-h-52 sm:max-h-56 w-full rounded-xl overflow-hidden bg-black/5`}>
            {/* Visual Image Preview */}
            <img
              src={previewUrl}
              alt="Selected Preview"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Uploading overlay */}
            {isUploading && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-white gap-2">
                <Loader2 className="w-6 h-6 animate-spin text-[#C8A49F]" />
                <span className="text-xs font-sans tracking-wide">Processing & Optimizing...</span>
              </div>
            )}

            {/* Hover Actions */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4">
              <span className="text-[11px] text-white/90 font-mono truncate max-w-[200px]">
                {value.startsWith("data:") ? "Direct Image Upload" : value.split("/").pop()}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1.5 rounded-full bg-white/90 hover:bg-white text-[#4D0E13] text-xs font-sans font-medium flex items-center gap-1.5 shadow-md transition-colors"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Replace</span>
                </button>
                <button
                  type="button"
                  onClick={() => onChange("")}
                  className="p-1.5 rounded-full bg-red-600/90 hover:bg-red-600 text-white shadow-md transition-colors"
                  title="Remove image"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#2A0A0D]/70 font-sans px-1">
            <span className="flex items-center gap-1 text-emerald-700 font-medium">
              <Check className="w-3.5 h-3.5" /> Image ready
            </span>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-[#4D0E13] hover:underline font-medium"
            >
              Choose different file
            </button>
          </div>
        </div>
      ) : (
        /* Empty Dropzone state */
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-all duration-200 flex flex-col items-center justify-center gap-3 ${isDragging
            ? "border-[#4D0E13] bg-[#FBF1EE] scale-[0.99]"
            : "border-[#C8A49F]/60 bg-[#FFF9F6] hover:bg-[#FBF1EE] hover:border-[#4D0E13]/80"
            }`}
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-2 py-4">
              <Loader2 className="w-8 h-8 animate-spin text-[#4D0E13]" />
              <p className="text-xs text-[#4D0E13] font-medium font-sans">Uploading your image...</p>
            </div>
          ) : (
            <>
              <div className="w-12 h-12 rounded-full bg-[#FBF1EE] border border-[#C8A49F]/40 flex items-center justify-center text-[#4D0E13] group-hover:scale-110 transition-transform">
                <UploadCloud className="w-6 h-6 text-[#8A3A42]" />
              </div>

              <div>
                <p className="text-xs font-sans font-semibold text-[#4D0E13]">
                  Click to select photo or drag and drop here
                </p>
                <p className="text-[11px] text-[#2A0A0D]/50 font-sans mt-0.5">
                  {helperText}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <span className="px-3 py-1 rounded-full bg-[#4D0E13] text-[#FFF9F6] text-[11px] font-sans font-medium">
                  Browse Files
                </span>
                <span className="text-[11px] text-[#2A0A0D]/40 font-sans">or choose from Media Library</span>
              </div>
            </>
          )}
        </div>
      )}

      {/* Optional Manual URL Input Toggle */}
      {showManualUrl && (
        <div className="pt-2 animate-fadeIn">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="e.g. /media/glamorous_bridal_makeup_portfolio.webp or https://..."
            className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/50 text-[#2A0A0D] font-mono focus:outline-none focus:border-[#4D0E13]"
          />
          <p className="text-[10px] text-[#2A0A0D]/50 mt-1">
            Manual path override (leave empty to use uploaded file)
          </p>
        </div>
      )}

      {/* ─── Media Library Modal ─── */}
      {showLibraryModal && (
        <div
          onClick={() => setShowLibraryModal(false)}
          className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full max-h-[85vh] bg-[#FFF9F6] rounded-3xl p-6 sm:p-8 border border-[#C8A49F]/40 shadow-2xl flex flex-col gap-5 overflow-hidden animate-fadeIn"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b pb-4 border-[#C8A49F]/20">
              <div>
                <h3 className="font-serif text-2xl text-[#4D0E13]">
                  Select from Media Library
                </h3>
                <p className="text-xs text-[#2A0A0D]/60 font-sans mt-0.5">
                  Click any verified salon photo to assign it directly
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowLibraryModal(false)}
                className="w-8 h-8 rounded-full bg-[#FBF1EE] hover:bg-[#C8A49F]/30 flex items-center justify-center text-[#4D0E13] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {["ALL", "Bridal", "Makeup", "Henna", "Hair", "Nails", "Spa", "Studio"].map((cat) => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setLibraryFilter(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-sans transition-colors ${libraryFilter === cat
                    ? "bg-[#4D0E13] text-[#FFF9F6] font-medium"
                    : "bg-[#FBF1EE] text-[#2A0A0D]/70 hover:bg-[#F3E3DF] border border-[#C8A49F]/30"
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Assets Grid */}
            <div className="flex-1 overflow-y-auto pr-1">
              {isLoadingLibrary ? (
                <div className="h-48 flex items-center justify-center">
                  <Loader2 className="w-8 h-8 animate-spin text-[#4D0E13]" />
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {filteredLibrary.map((asset) => {
                    const isSelected = value === asset.url;
                    return (
                      <div
                        key={asset.id}
                        onClick={() => {
                          onChange(asset.url);
                          setShowLibraryModal(false);
                        }}
                        className={`group relative aspect-[3/4] rounded-xl overflow-hidden border cursor-pointer transition-all ${isSelected
                          ? "border-[#4D0E13] ring-2 ring-[#4D0E13] shadow-md"
                          : "border-[#C8A49F]/40 hover:border-[#4D0E13] hover:shadow-sm"
                          }`}
                      >
                        <img
                          src={toMediaUrl(asset.url)}
                          alt={asset.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-2 flex flex-col justify-end text-white">
                          <span className="text-[10px] font-sans font-medium line-clamp-1">
                            {asset.name}
                          </span>
                          <span className="text-[9px] text-[#C8A49F] uppercase tracking-wider">
                            {asset.category}
                          </span>
                        </div>
                        {isSelected && (
                          <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#4D0E13] text-white flex items-center justify-center shadow-sm">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="pt-3 border-t border-[#C8A49F]/20 flex items-center justify-between">
              <span className="text-xs text-[#2A0A0D]/50 font-sans">
                {filteredLibrary.length} photographs available
              </span>
              <button
                type="button"
                onClick={() => setShowLibraryModal(false)}
                className="px-4 py-1.5 rounded-full border border-[#C8A49F]/60 text-xs font-sans text-[#4D0E13] hover:bg-[#FBF1EE]"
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