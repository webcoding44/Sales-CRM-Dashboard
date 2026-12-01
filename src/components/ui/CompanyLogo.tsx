import { TONES } from "@/lib/tones";
import { cn } from "@/lib/utils";
import type { Tone } from "@/types";

interface CompanyLogoProps {
  name: string;
  tone: Tone;
  size?: "sm" | "md" | "lg";
}

const SIZES = { sm: "h-6 w-6 text-[10px]", md: "h-8 w-8 text-xs", lg: "h-10 w-10 text-sm" } as const;

/** Generated square logo tile for companies. */
export function CompanyLogo({ name, tone, size = "sm" }: CompanyLogoProps) {
  const t = TONES[tone];
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-md font-bold ring-1",
        t.bg,
        t.text,
        t.ring,
        SIZES[size],
      )}
    >
      {name.charAt(0)}
    </span>
  );
}
