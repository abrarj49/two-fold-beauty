"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";

interface DandelionBloomProps {
  baseAngle?: number; // Main direction rays fan out in degrees (0 = right, 90 = down, 180 = left, 270 = up)
  spreadDeg?: number; // Total angular width of the fan
  count?: number; // Number of spokes
  minR?: number; // Min length of spoke
  maxR?: number; // Max length of spoke
  stemAngle?: number; // Direction the stem comes from
  stemLen?: number;
  stroke?: string;
  strokeWidth?: number;
  className?: string;
  style?: React.CSSProperties;
  swayDuration?: number;
  swayRange?: number;
  floatDelay?: number;
}

export function DandelionBloom({
  baseAngle = 205,
  spreadDeg = 90,
  count = 26,
  minR = 85,
  maxR = 165,
  stemAngle = 35,
  stemLen = 70,
  stroke = "#C96A84",
  strokeWidth = 1.15,
  className = "",
  style = {},
  swayDuration = 8,
  swayRange = 4,
  floatDelay = 0,
}: DandelionBloomProps) {
  // Center of the flower head within the SVG viewBox
  const cx = 160;
  const cy = 160;

  const { stemPath, rayPaths, barbPaths } = useMemo(() => {
    // 1. Natural Curved Stem
    const stemRad = (stemAngle * Math.PI) / 180;
    const sx = cx + Math.cos(stemRad) * stemLen;
    const sy = cy + Math.sin(stemRad) * stemLen;
    // Elegant bezier curve for organic stem
    const cpx = cx + Math.cos(stemRad + 0.35) * (stemLen * 0.55);
    const cpy = cy + Math.sin(stemRad + 0.35) * (stemLen * 0.55) + 8;
    const stem = `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cpx.toFixed(1)} ${cpy.toFixed(1)} ${cx} ${cy}`;

    // 2. Rays and feather barbs
    const rays: string[] = [];
    const barbs: string[] = [];

    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const angleDeg = baseAngle - spreadDeg / 2 + t * spreadDeg;
      const rad = (angleDeg * Math.PI) / 180;

      // Natural organic wave along the perimeter (fan dome)
      const domeFactor = Math.sin(t * Math.PI);
      const r =
        minR +
        domeFactor * (maxR - minR) +
        Math.sin(i * 3.4) * 10 +
        (i % 2 === 0 ? 5 : -4);

      const ex = cx + Math.cos(rad) * r;
      const ey = cy + Math.sin(rad) * r;

      // Main ray spoke
      rays.push(`M ${cx} ${cy} L ${ex.toFixed(1)} ${ey.toFixed(1)}`);

      // Delicate feather tufts at tip (feathered hairs branching out like dandelion seed parachute)
      const barbLength = 12 + Math.sin(i * 2.3) * 4;
      const barbAngles = [-24, -12, 0, 12, 24];

      for (const dAng of barbAngles) {
        const bRad = ((angleDeg + dAng) * Math.PI) / 180;
        const bx = ex + Math.cos(bRad) * barbLength;
        const by = ey + Math.sin(bRad) * barbLength;
        barbs.push(`M ${ex.toFixed(1)} ${ey.toFixed(1)} L ${bx.toFixed(1)} ${by.toFixed(1)}`);
      }
    }

    return {
      stemPath: stem,
      rayPaths: rays.join(" "),
      barbPaths: barbs.join(" "),
    };
  }, [baseAngle, spreadDeg, count, minR, maxR, stemAngle, stemLen]);

  return (
    <motion.div
      className={`pointer-events-none select-none ${className}`}
      style={{
        transformOrigin: `${cx}px ${cy}px`,
        ...style,
      }}
      animate={{
        rotate: [-swayRange, swayRange, -swayRange],
        y: [-4, 4, -4],
        scale: [1, 1.025, 1],
      }}
      transition={{
        duration: swayDuration,
        repeat: Infinity,
        ease: "easeInOut",
        delay: floatDelay,
      }}
    >
      <svg
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Seed Node Receptacle */}
        <circle cx={cx} cy={cy} r={3} fill={stroke} />

        {/* Stem */}
        <path
          d={stemPath}
          stroke={stroke}
          strokeWidth={strokeWidth * 1.4}
          strokeLinecap="round"
        />

        {/* Delicate Radiating Spokes */}
        <path
          d={rayPaths}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          opacity={0.85}
        />

        {/* Feathery Dandelion Tufts */}
        <path
          d={barbPaths}
          stroke={stroke}
          strokeWidth={strokeWidth * 0.8}
          strokeLinecap="round"
          opacity={0.75}
        />
      </svg>
    </motion.div>
  );
}

// Single drifting dandelion parachute seed for poetic breeze effect
export function DriftingSeed({
  className = "",
  style = {},
  duration = 14,
  delay = 0,
}: {
  className?: string;
  style?: React.CSSProperties;
  duration?: number;
  delay?: number;
}) {
  return (
    <motion.div
      className={`absolute pointer-events-none select-none ${className}`}
      style={style}
      animate={{
        x: [0, 70, 140],
        y: [0, -20, -50],
        rotate: [0, 15, -10, 20],
        opacity: [0, 0.7, 0.75, 0],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 20 L12 8 M12 8 L8 3 M12 8 L10 2 M12 8 L12 2 M12 8 L14 2 M12 8 L16 3"
          stroke="#C96A84"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <circle cx="12" cy="20" r="1.1" fill="#C96A84" />
      </svg>
    </motion.div>
  );
}
