import type { Tone } from "@/types";

interface ToneStyle {
  /** Hex color for SVG usage */
  hex: string;
  text: string;
  bg: string;
  border: string;
  solid: string;
  ring: string;
}

/**
 * Central color palette. Class names are written out in full so Tailwind
 * can statically detect them.
 */
export const TONES: Record<Tone, ToneStyle> = {
  teal: {
    hex: "#dfbd7d",
    text: "text-brand-300",
    bg: "bg-brand-400/15",
    border: "border-brand-400/40",
    solid: "bg-brand-400",
    ring: "ring-brand-400/30",
  },
  red: {
    hex: "#f87171",
    text: "text-red-400",
    bg: "bg-red-400/15",
    border: "border-red-400/40",
    solid: "bg-red-400",
    ring: "ring-red-400/30",
  },
  amber: {
    hex: "#fbbf24",
    text: "text-amber-300",
    bg: "bg-amber-400/15",
    border: "border-amber-400/40",
    solid: "bg-amber-400",
    ring: "ring-amber-400/30",
  },
  blue: {
    hex: "#60a5fa",
    text: "text-blue-400",
    bg: "bg-blue-400/15",
    border: "border-blue-400/40",
    solid: "bg-blue-400",
    ring: "ring-blue-400/30",
  },
  green: {
    hex: "#4ade80",
    text: "text-green-400",
    bg: "bg-green-400/15",
    border: "border-green-400/40",
    solid: "bg-green-400",
    ring: "ring-green-400/30",
  },
  purple: {
    hex: "#a78bfa",
    text: "text-violet-400",
    bg: "bg-violet-400/15",
    border: "border-violet-400/40",
    solid: "bg-violet-400",
    ring: "ring-violet-400/30",
  },
  pink: {
    hex: "#f472b6",
    text: "text-pink-400",
    bg: "bg-pink-400/15",
    border: "border-pink-400/40",
    solid: "bg-pink-400",
    ring: "ring-pink-400/30",
  },
};
