"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function ThemeSwitcherContent() {
  const searchParams = useSearchParams();
  const [currentTheme, setCurrentTheme] = useState("rosewood");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // 1. Check query param ?theme=
    const queryTheme = searchParams ? searchParams.get("theme") : null;
    const savedTheme = localStorage.getItem("tf_theme");
    const active = queryTheme || savedTheme || "rosewood";

    setCurrentTheme(active);
    document.documentElement.setAttribute("data-theme", active);
  }, [searchParams]);

  const switchTheme = (theme: "rosewood" | "plum" | "olive") => {
    setCurrentTheme(theme);
    localStorage.setItem("tf_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  };

  if (!mounted) return null;

  return (
    <aside
      aria-label="Theme Preview Controls"
      className="fixed bottom-4 right-4 z-[9990] flex items-center gap-1.5 p-1.5 rounded-full bg-[var(--surface)] shadow-[0_8px_24px_rgba(0,0,0,0.14)] text-[11px] font-sans font-medium"
    >
      <span className="text-[9px] uppercase tracking-wider text-[var(--ink-soft)] px-2 font-semibold">
        Theme
      </span>
      <button
        onClick={() => switchTheme("rosewood")}
        className={`px-3 py-1 rounded-full transition-all ${
          currentTheme === "rosewood"
            ? "bg-[var(--primary)] text-[var(--primary-ink)] font-semibold shadow-sm"
            : "text-[var(--ink)] hover:bg-[var(--bg-soft)]"
        }`}
      >
        Rosewood
      </button>
      <button
        onClick={() => switchTheme("plum")}
        className={`px-3 py-1 rounded-full transition-all ${
          currentTheme === "plum"
            ? "bg-[var(--primary)] text-[var(--primary-ink)] font-semibold shadow-sm"
            : "text-[var(--ink)] hover:bg-[var(--bg-soft)]"
        }`}
      >
        Plum
      </button>
      <button
        onClick={() => switchTheme("olive")}
        className={`px-3 py-1 rounded-full transition-all ${
          currentTheme === "olive"
            ? "bg-[var(--primary)] text-[var(--primary-ink)] font-semibold shadow-sm"
            : "text-[var(--ink)] hover:bg-[var(--bg-soft)]"
        }`}
      >
        Olive
      </button>
    </aside>
  );
}

export default function ThemeSwitcher() {
  return (
    <Suspense fallback={null}>
      <ThemeSwitcherContent />
    </Suspense>
  );
}
