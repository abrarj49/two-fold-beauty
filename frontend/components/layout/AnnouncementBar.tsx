"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import pagesData from "@/data/pages.json";

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(true);
  const announcement = pagesData.announcement;

  useEffect(() => {
    const isDismissed = localStorage.getItem("tf_announcement_dismissed");
    if (!isDismissed) {
      setDismissed(false);
    }
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    localStorage.setItem("tf_announcement_dismissed", "true");
  };

  if (!announcement || !announcement.enabled || dismissed) return null;

  // Ticker items
  const tickerItems = [
    "Bridal makeup 20% off",
    "Home service across Dubai",
    "Complimentary bridal trial",
    "Book on WhatsApp",
  ];

  return (
    <aside
      aria-label="Salon Announcement"
      className="relative z-40 bg-[var(--bg-soft)] text-[var(--ink)] text-[12px] font-sans py-2 px-4 overflow-hidden border-0"
    >
      <div className="max-w-[var(--max-w)] mx-auto flex items-center justify-between gap-4">
        {/* Ticker Content */}
        <div className="flex-1 overflow-hidden">
          <div className="marquee">
            <div className="marquee__track">
              {Array.from({ length: 4 }).map((_, repeatIdx) => (
                <div key={repeatIdx} className="inline-flex items-center gap-6">
                  {tickerItems.map((item, idx) => (
                    <span key={idx} className="inline-flex items-center gap-6">
                      <span className="font-medium tracking-wide">
                        {item}
                      </span>
                      <span className="text-[var(--accent)] font-serif">✦</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right CTA + Dismiss button */}
        <div className="flex items-center gap-3 shrink-0 pl-2">
          <Link
            href={announcement.link || "/book"}
            className="hidden sm:inline-block text-[11px] uppercase tracking-wider text-[var(--primary)] font-semibold hover:underline"
          >
            Reserve Now →
          </Link>
          <button
            onClick={handleDismiss}
            aria-label="Dismiss Announcement"
            className="text-[var(--ink-soft)] hover:text-[var(--ink)] transition-colors p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
