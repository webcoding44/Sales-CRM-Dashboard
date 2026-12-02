"use client";

import { useId, type ReactNode } from "react";
import gsap from "gsap";
import { useGsapScope } from "@/hooks/useGsapScope";

interface RadialProgressProps {
  /** 0 – 100 */
  value: number;
  size?: number;
  thickness?: number;
  children?: ReactNode;
}

/** Glowing circular progress ring that fills on mount. */
export function RadialProgress({ value, size = 150, thickness = 12, children }: RadialProgressProps) {
  const gradientId = `radial-${useId().replace(/:/g, "")}`;
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const target = circumference * (1 - value / 100);

  const ref = useGsapScope<SVGSVGElement>((el) => {
    gsap.fromTo(
      el.querySelector("[data-progress]"),
      { strokeDashoffset: circumference },
      { strokeDashoffset: target, duration: 1.8, delay: 0.4, ease: "power3.out" },
    );
  }, [value]);

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg ref={ref} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" role="img" aria-label={`${value}% complete`}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f3dfb7" />
            <stop offset="100%" stopColor="#c99c52" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(223,189,125,0.11)" strokeWidth={thickness} />
        <circle
          data-progress
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={thickness}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={target}
          style={{ filter: "drop-shadow(0 0 8px rgba(223,189,125,0.4))" }}
        />
      </svg>
      {children && <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>}
    </div>
  );
}
