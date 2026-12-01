"use client";

import type { ReactNode } from "react";
import gsap from "gsap";
import { useGsapScope } from "@/hooks/useGsapScope";

export interface DonutSegment {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  segments: DonutSegment[];
  size?: number;
  thickness?: number;
  children?: ReactNode;
}

const GAP = 3;

/** Donut chart whose segments sweep in one after another. */
export function DonutChart({ segments, size = 120, thickness = 18, children }: DonutChartProps) {
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((sum, s) => sum + s.value, 0);

  let offset = 0;
  const arcs = segments.map((segment) => {
    const length = (segment.value / total) * circumference;
    const arc = { ...segment, length: Math.max(length - GAP, 1), offset };
    offset += length;
    return arc;
  });

  const ref = useGsapScope<SVGSVGElement>((el) => {
    gsap.from(el.querySelectorAll("circle[data-arc]"), {
      attr: { "stroke-dasharray": `0 ${circumference}` },
      duration: 1,
      delay: 0.4,
      stagger: 0.12,
      ease: "power2.out",
    });
  }, []);

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg ref={ref} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" role="img" aria-label="Donut chart">
        {arcs.map((arc) => (
          <circle
            key={arc.label}
            data-arc
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={arc.color}
            strokeWidth={thickness}
            strokeDasharray={`${arc.length} ${circumference - arc.length}`}
            strokeDashoffset={-arc.offset}
          />
        ))}
      </svg>
      {children && <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>}
    </div>
  );
}
