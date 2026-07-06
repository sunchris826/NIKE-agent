import React from "react";
import { SHOE_COLORS } from "../data";

interface SneakerVisualProps {
  shoeId: string;
  className?: string;
  size?: number;
}

export default function SneakerVisual({ shoeId, className = "h-16 w-16", size = 64 }: SneakerVisualProps) {
  // Gracefully fallback to standard colors if ID is generated or unknown
  let colors = SHOE_COLORS[shoeId];
  if (!colors) {
    // Generate simple pseudo-colors based on string hashing so they always look coordinated and never broken!
    let hash = 0;
    for (let i = 0; i < shoeId.length; i++) {
      hash = shoeId.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue1 = Math.abs(hash % 360);
    const hue2 = Math.abs((hash * 3) % 360);
    colors = {
      body: `hsl(${hue1}, 75%, 65%)`,
      swoosh: `hsl(${hue2}, 85%, 45%)`,
      sole: "#111111",
      highlight: `hsl(${hue1}, 60%, 80%)`,
      accent: "#FFFFFF"
    };
  }

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <svg
        width={size}
        height={Math.round(size * 0.6)}
        viewBox="0 0 120 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transform hover:scale-105 transition-all duration-300 drop-shadow-md"
      >
        {/* Soft elegant shadow */}
        <ellipse cx="60" cy="65" rx="42" ry="5" fill="black" fillOpacity="0.15" />

        {/* Sneaker Main Upper Body Layer */}
        <path
          d="M 12 45 C 12 45 15 28 28 20 C 35 16 48 24 60 22 C 70 20 78 12 85 10 C 95 8 102 12 108 22 C 114 30 112 48 102 52 C 95 55 24 55 12 45 Z"
          fill={colors.body}
          stroke="#111111"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Heal Counter Graphic Trim */}
        <path
          d="M 12 45 C 15 35 22 28 32 32 C 28 42 22 46 12 45 Z"
          fill={colors.highlight}
          stroke="#111111"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Toe Tip Mudguard Panel Layer */}
        <path
          d="M 92 24 C 98 21 110 32 108 44 C 102 44 95 35 92 24 Z"
          fill={colors.highlight}
          stroke="#111111"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Specialized Air Bubble Pods for Air Max DN / Tech models */}
        {shoeId === "dnd" && (
          <g>
            <circle cx="28" cy="56" r="4" fill={colors.accent} stroke="#111111" strokeWidth="1" />
            <circle cx="38" cy="56" r="4" fill={colors.accent} stroke="#111111" strokeWidth="1" />
            <circle cx="48" cy="56" r="4" fill={colors.accent} stroke="#111111" strokeWidth="1" />
          </g>
        )}

        {/* Air Max sole bubble look or standard outsole */}
        <path
          d="M 12 50 C 18 53 45 54 60 54 C 75 54 98 53 108 50 C 110 53 105 58 100 58 C 80 61 35 61 12 58 C 10 55 10 52 12 50 Z"
          fill={colors.sole}
          stroke="#111111"
          strokeWidth="2"
        />

        {/* Outer Sole Rubber Bottom */}
        <path
          d="M 14 58 C 35 61 80 61 98 58 L 96 62 C 80 63 35 63 16 62 L 14 58 Z"
          fill="#111111"
        />

        {/* Laces Visual Path */}
        <path
          d="M 68 22 L 58 35 M 71 21 L 62 31 M 74 19 L 66 27 M 78 17 L 70 23"
          stroke="#111111"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Interactive Tongue panel */}
        <path
          d="M 65 22 C 67 16 74 11 80 13 C 80 13 78 24 74 24"
          fill={colors.body}
          stroke="#111111"
          strokeWidth="1.5"
        />

        {/* Iconic Nike Accent Swoosh Path */}
        <path
          d="M 40 38 C 50 38 65 30 84 18 C 81 26 73 38 62 42 C 55 44 42 44 40 38 Z"
          fill={colors.swoosh}
          stroke="#111111"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Miniature Swoosh Accent or Nike logo helper */}
        <circle cx="20" cy="38" r="2" fill={colors.accent} />
      </svg>
    </div>
  );
}
