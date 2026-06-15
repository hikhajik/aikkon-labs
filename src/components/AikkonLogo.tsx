"use client";

import { cn } from "@/lib/utils";

interface AikkonLogoMarkProps {
  className?: string;
  size?: number;
  animated?: boolean;
}

/** Custom Aikkon Labs mark — prism-A lattice with orbital core (proprietary SVG, not from icon libraries). */
export function AikkonLogoMark({
  className,
  size = 40,
  animated = false,
}: AikkonLogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(animated && "aikkon-logo-pulse", className)}
      role="img"
      aria-label="Aikkon Labs logo"
    >
      <defs>
        <linearGradient id="aikkon-grad" x1="4" y1="4" x2="44" y2="44">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="50%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#22C55E" />
        </linearGradient>
        <linearGradient id="aikkon-core" x1="18" y1="18" x2="30" y2="30">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <filter id="aikkon-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Hexagonal lab frame */}
      <path
        d="M24 3 L42 13.5 V34.5 L24 45 L6 34.5 V13.5 Z"
        stroke="url(#aikkon-grad)"
        strokeWidth="1.5"
        fill="rgba(124,58,237,0.08)"
        filter="url(#aikkon-glow)"
      />

      {/* Stylized "A" — converging research pillars */}
      <path
        d="M15 36 L24 14 L33 36"
        stroke="url(#aikkon-grad)"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 28 H29.5"
        stroke="#06B6D4"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Orbital intelligence ring */}
      <ellipse
        cx="24"
        cy="26"
        rx="11"
        ry="4.5"
        stroke="url(#aikkon-grad)"
        strokeWidth="1.2"
        strokeDasharray="3 2"
        opacity="0.75"
        className={animated ? "aikkon-orbit" : undefined}
      />

      {/* Central knowledge nucleus */}
      <circle cx="24" cy="26" r="3.5" fill="url(#aikkon-core)" />
      <circle cx="24" cy="26" r="1.2" fill="#FFFFFF" opacity="0.95" />

      {/* Satellite nodes — unique 3-point constellation */}
      <circle cx="24" cy="14" r="1.8" fill="#22C55E" />
      <circle cx="11" cy="32" r="1.5" fill="#06B6D4" opacity="0.9" />
      <circle cx="37" cy="32" r="1.5" fill="#7C3AED" opacity="0.9" />
      <path
        d="M24 16 V22 M12 31 L18 28 M36 31 L30 28"
        stroke="url(#aikkon-grad)"
        strokeWidth="0.8"
        opacity="0.5"
      />
    </svg>
  );
}

interface BrandLogoProps {
  showWordmark?: boolean;
  size?: number;
  className?: string;
  animated?: boolean;
}

export function BrandLogo({
  showWordmark = true,
  size = 40,
  className,
  animated = false,
}: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "flex items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 p-1.5 shadow-neon",
          animated && "group-hover:scale-105 transition-transform"
        )}
      >
        <AikkonLogoMark size={size - 8} animated={animated} />
      </span>
      {showWordmark && (
        <span className="font-bold text-lg tracking-tight leading-none">
          Aikkon <span className="text-gradient">Labs</span>
        </span>
      )}
    </span>
  );
}
