"use client";

import { useId } from "react";
import gsap from "gsap";
import { useGsapScope } from "@/hooks/useGsapScope";
import { areaPath, linePath, toPoints } from "@/lib/chart";
import type { ForecastSeries } from "@/types";

interface AreaChartProps {
  data: ForecastSeries;
  /** Maximum of the Y axis in millions. */
  maxY?: number;
  width?: number;
  height?: number;
  className?: string;
}

const PAD = { top: 12, right: 14, bottom: 24, left: 34 };

/** Closed-won area + dashed forecast line with animated draw-in and pulsing end point. */
export function AreaChart({ data, maxY = 4, width = 320, height = 170, className }: AreaChartProps) {
  const gradientId = `area-${useId().replace(/:/g, "")}`;
  const domain = { min: 0, max: maxY };
  const wonPts = toPoints(data.closedWon, width, height, PAD, domain);
  const forecastPts = toPoints(data.forecast, width, height, PAD, domain);
  const baseY = height - PAD.bottom;
  const end = wonPts[wonPts.length - 1];
  const ticks = Array.from({ length: maxY + 1 }, (_, i) => i);

  const ref = useGsapScope<SVGSVGElement>((el) => {
    const tl = gsap.timeline({ delay: 0.3 });
    tl.fromTo(
      el.querySelector("[data-plot]"),
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0% 0 0)", duration: 1.6, ease: "power2.inOut" },
    ).from(
      el.querySelectorAll("[data-end]"),
      { scale: 0, transformOrigin: "center", duration: 0.5, ease: "back.out(3)", stagger: 0.08 },
      "-=0.3",
    );
  }, []);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      role="img"
      aria-label="Revenue forecast chart"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0" />
        </linearGradient>
      </defs>

      {ticks.map((tick) => {
        const y = PAD.top + (height - PAD.top - PAD.bottom) * (1 - tick / maxY);
        return (
          <g key={tick}>
            <line x1={PAD.left} x2={width - PAD.right} y1={y} y2={y} stroke="rgba(148,197,255,0.1)" strokeDasharray="3 4" />
            <text x={PAD.left - 8} y={y + 3} textAnchor="end" fontSize="8.5" fill="#64748b">
              {tick === 0 ? "$0" : `$${tick}M`}
            </text>
          </g>
        );
      })}

      {data.labels.map((label, i) => (
        <text key={label} x={wonPts[i].x} y={height - 6} textAnchor="middle" fontSize="8.5" fill="#64748b">
          {label}
        </text>
      ))}

      <g data-plot>
        <path d={areaPath(wonPts, baseY)} fill={`url(#${gradientId})`} />
        <path d={linePath(forecastPts)} fill="none" stroke="#5eead4" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d={linePath(wonPts)} fill="none" stroke="#2dd4bf" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      <circle data-end cx={end.x} cy={end.y} r="8" fill="#2dd4bf" fillOpacity="0.18" />
      <circle data-end cx={end.x} cy={end.y} r="3.5" fill="#06121f" stroke="#2dd4bf" strokeWidth="2" />
    </svg>
  );
}
