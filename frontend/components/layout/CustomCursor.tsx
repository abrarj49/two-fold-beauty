"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on desktop with fine pointer
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reducedMotion) return;

    setIsVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Check if target has cursor attributes
      const target = (e.target as HTMLElement).closest("[data-cursor]");
      if (target) {
        setIsHovered(true);
        setCursorText(target.getAttribute("data-cursor") || "");
      } else {
        const isClickable = (e.target as HTMLElement).closest("a, button, input, select, textarea");
        if (isClickable) {
          setIsHovered(true);
          setCursorText("");
        } else {
          setIsHovered(false);
          setCursorText("");
        }
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99998] overflow-hidden">
      {/* Outer Follower Ring / Pill */}
      <motion.div
        animate={{
          x: position.x - (cursorText ? 36 : isHovered ? 24 : 16),
          y: position.y - (cursorText ? 36 : isHovered ? 24 : 16),
          width: cursorText ? 72 : isHovered ? 48 : 32,
          height: cursorText ? 72 : isHovered ? 48 : 32,
          backgroundColor: cursorText
            ? "rgba(77, 14, 19, 0.9)"
            : isHovered
            ? "rgba(200, 164, 159, 0.25)"
            : "transparent",
          borderColor: isHovered ? "rgba(200, 164, 159, 0.8)" : "rgba(77, 14, 19, 0.35)",
        }}
        transition={{ type: "spring", stiffness: 350, damping: 28 }}
        className="rounded-full border flex items-center justify-center backdrop-blur-[2px]"
      >
        {cursorText && (
          <span className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#FFF9F6] font-medium">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Tiny inner center dot */}
      {!cursorText && (
        <motion.div
          animate={{
            x: position.x - 3,
            y: position.y - 3,
            scale: isHovered ? 0 : 1,
          }}
          transition={{ type: "spring", stiffness: 600, damping: 40 }}
          className="w-1.5 h-1.5 rounded-full bg-[#942548]"
        />
      )}
    </div>
  );
}

