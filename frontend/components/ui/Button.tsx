"use client";

import { useRef, useState, ReactNode } from "react";
import Link from "next/link";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "white" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  magnetic?: boolean;
}

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  disabled = false,
  magnetic = true,
}: ButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement | null>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!magnetic || disabled) return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const el = buttonRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) * 0.25;
    const deltaY = (e.clientY - centerY) * 0.25;

    setTransform({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setTransform({ x: 0, y: 0 });
  };

  const variantStyles = {
    primary:
      "bg-[#4D0E13] text-[#FFF9F6] hover:bg-[#64151C] shadow-sm border border-transparent",
    secondary:
      "bg-[#C8A49F] text-[#4D0E13] hover:bg-[#D9BBB7] shadow-sm border border-transparent",
    outline:
      "bg-transparent text-[#4D0E13] border border-[#4D0E13]/40 hover:border-[#4D0E13] hover:bg-[#4D0E13]/5",
    white:
      "bg-[#FFF9F6] text-[#4D0E13] hover:bg-[#FBF1EE] shadow-md border border-transparent",
    ghost:
      "bg-transparent text-inherit hover:text-[#C8A49F] border border-transparent",
  };

  const sizeStyles = {
    sm: "px-4 py-2 text-[11px] tracking-[0.18em]",
    md: "px-6 py-3 text-xs tracking-[0.2em]",
    lg: "px-8 py-4 text-xs tracking-[0.22em]",
  };

  const baseClasses = `relative inline-flex items-center justify-center gap-2 rounded-full uppercase font-sans font-medium transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:pointer-events-none ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  const style = magnetic
    ? {
        transform: `translate(${transform.x}px, ${transform.y}px)`,
        transition: transform.x === 0 ? "transform 0.4s ease-out" : "transform 0.1s ease-out",
      }
    : undefined;

  if (href) {
    return (
      <Link
        href={href}
        ref={buttonRef as React.RefObject<HTMLAnchorElement>}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={baseClasses}
        style={style}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={buttonRef as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={baseClasses}
      style={style}
    >
      {children}
    </button>
  );
}

