"use client";

import { useState, useRef, DragEvent, ChangeEvent } from "react";
import {
  Film,
  UploadCloud,
  Trash2,
  RefreshCw,
  Check,
  Loader2,
  Link2,
} from "lucide-react";
import { toMediaUrl } from "@/lib/media";

interface DirectVideoUploaderProps {
  label?: string;
  value: string;
  onChange: (url: string) => void;
  required?: boolean;
  helperText?: string;
}

export default function DirectVideoUploader({
  label = "Reel Video (MP4 / MOV / WEBM)",
  value,
  onChange,
  required = true,
  helperText = "Upload a vertical 9:16 reel video directly from your device.",
}: DirectVideoUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [showManualUrl, setShowManualUrl] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const previewUrl = value ? toMediaUrl(value, "") : "";

  const processFile = async (file: File) => {
    setUploadError(null);
    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    const isVideo =
      file.type.startsWith("video/") ||
      ["mp4", "mov", "webm", "m4v"].includes(ext);

    if (!isVideo) {
      setUploadError("Please select a valid video file (MP4, MOV, or WEBM).");
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload-video", {
        method: "POST",
        body: formData,
      });

      const json = await res.json();
      if (json?.success && json?.url) {
        onChange(json.url);
      } else {
        setUploadError(json?.error || "Could not upload video. Try pasting a direct MP4 URL.");
      }
    } catch (err: any) {
      setUploadError(err?.message || "Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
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

  return (
    <div className="space-y-2.5">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2">
        <label className="text-[11px] uppercase tracking-wider text-[#942548] font-sans font-semibold flex items-center gap-1.5">
          <Film className="w-3.5 h-3.5 text-[#942548]" />
          <span>{label}</span>
          {required && <span className="text-red-500">*</span>}
        </label>

        <button
          type="button"
          onClick={() => setShowManualUrl(!showManualUrl)}
          className="inline-flex items-center gap-1 text-[11px] font-sans text-[#2A0A0D]/60 hover:text-[#942548] transition-colors"
        >
          <Link2 className="w-3 h-3" />
          <span>{showManualUrl ? "Hide URL" : "Paste MP4 URL"}</span>
        </button>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm,.m4v"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Video Preview OR Dropzone */}
      {previewUrl ? (
        <div className="rounded-2xl border border-[#C8A49F]/50 bg-[#FBF1EE]/70 p-3 space-y-2.5">
          <div className="relative mx-auto w-44 aspect-[9/16] max-h-60 rounded-xl overflow-hidden bg-black shadow-md">
            <video
              key={previewUrl}
              src={previewUrl}
              autoPlay
              loop
              muted
              playsInline
              controls
              className="w-full h-full object-cover"
            />
            {isUploading && (
              <div className="absolute inset-0 bg-black/70 backdrop-blur-xs flex flex-col items-center justify-center text-white gap-2 z-20">
                <Loader2 className="w-6 h-6 animate-spin text-[#E8A9BA]" />
                <span className="text-[11px] font-sans">Uploading video...</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between text-[11px] font-sans px-1 pt-1">
            <span className="flex items-center gap-1 text-emerald-700 font-medium truncate max-w-[200px]">
              <Check className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{value.split("/").pop() || "Video ready"}</span>
            </span>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[#942548] border border-[#C8A49F]/40 hover:bg-[#FDE2E8] font-medium transition-colors"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Replace</span>
              </button>
              <button
                type="button"
                onClick={() => onChange("")}
                className="p-1.5 rounded-full bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                title="Remove video"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          onClick={() => !isUploading && fileInputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-all duration-200 flex flex-col items-center justify-center gap-3 ${
            isDragging
              ? "border-[#942548] bg-[#FDE2E8]/40 scale-[0.99]"
              : "border-[#C8A49F]/60 bg-[#FFF9F6] hover:bg-[#FBF1EE] hover:border-[#942548]/80"
          }`}
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-2 py-4">
              <Loader2 className="w-8 h-8 animate-spin text-[#942548]" />
              <p className="text-xs text-[#942548] font-semibold font-sans">
                Uploading your reel video...
              </p>
            </div>
          ) : (
            <>
              <div className="w-12 h-12 rounded-full bg-[#FBF1EE] border border-[#C8A49F]/40 flex items-center justify-center text-[#942548]">
                <UploadCloud className="w-6 h-6" />
              </div>

              <div>
                <p className="text-xs font-sans font-semibold text-[#942548]">
                  Click to upload reel video or drag & drop here
                </p>
                <p className="text-[11px] text-[#2A0A0D]/60 font-sans mt-0.5">
                  {helperText}
                </p>
              </div>

              <span className="px-4 py-1.5 rounded-full bg-[#942548] text-[#FFF9F6] text-[11px] font-sans font-medium shadow-xs">
                Browse MP4 / MOV Video
              </span>
            </>
          )}
        </div>
      )}

      {/* Upload Error */}
      {uploadError && (
        <p className="text-[11px] text-red-600 font-sans font-medium bg-red-50 border border-red-200 px-3 py-2 rounded-xl">
          {uploadError}
        </p>
      )}

      {/* Optional Manual URL Input */}
      {showManualUrl && (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://... or /media/reels/reel-1.mp4"
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#942548]"
        />
      )}
    </div>
  );
}
