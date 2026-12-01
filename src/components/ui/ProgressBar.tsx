"use client";

import gsap from "gsap";
import { useGsapScope } from "@/hooks/useGsapScope";
import { TONES } from "@/lib/tones";
import { cn } from "@/lib/utils";
import type { Tone } from "@/types";

interface ProgressBarProps {
  value: number;
  tone?: Tone;
  className?: string;
}

export function ProgressBar({ value, tone = "teal", className }: ProgressBarProps) {
  const ref = useGsapScope<HTMLDivElement>((el) => {
    gsap.from(el.firstElementChild, {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 1.1,
      delay: 0.35,
      ease: "power3.out",
    });
  }, [value]);

  return (
    <div ref={ref} className={cn("h-1 w-full overflow-hidden rounded-full bg-white/[0.07]", className)}>
      <div
        className={cn("h-full rounded-full", TONES[tone].solid)}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
