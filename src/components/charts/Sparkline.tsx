"use client";

import { useId } from "react";
import gsap from "gsap";
import { useGsapScope } from "@/hooks/useGsapScope";
import { areaPath, linePath, toPoints } from "@/lib/chart";

interface SparklineProps {
  series: number[];
  color: string;
  className?: string;
}

/** Tiny smooth area chart that wipes in from the left. */
export function Sparkline({ series, color, className }: SparklineProps) {
  const gradientId = `spark-${useId().replace(/:/g, "")}`;
  const points = toPoints(series, 100, 40, { top: 4, bottom: 2 });

  const ref = useGsapScope<SVGSVGElement>((el) => {
    gsap.fromTo(
      el,
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0% 0 0)", duration: 1.4, delay: 0.35, ease: "power2.out" },
    );
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.45" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath(points, 40)} fill={`url(#${gradientId})`} />
      <path
        d={linePath(points)}
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
