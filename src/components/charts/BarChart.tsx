"use client";

import gsap from "gsap";
import { useGsapScope } from "@/hooks/useGsapScope";

export interface BarDatum {
  label: string;
  primary: number;
  secondary?: number;
}

interface BarChartProps {
  data: BarDatum[];
  max: number;
  height?: number;
  primaryLabel?: string;
  secondaryLabel?: string;
  valuePrefix?: string;
  valueSuffix?: string;
}

/** Grouped column chart (div based, so it is fully responsive). Bars grow upward on mount. */
export function BarChart({
  data,
  max,
  height = 200,
  primaryLabel = "Revenue",
  secondaryLabel = "Target",
  valuePrefix = "",
  valueSuffix = "",
}: BarChartProps) {
  const ref = useGsapScope<HTMLDivElement>((el) => {
    gsap.from(el.querySelectorAll("[data-bar]"), {
      scaleY: 0,
      transformOrigin: "bottom",
      duration: 0.9,
      delay: 0.35,
      stagger: 0.05,
      ease: "power3.out",
    });
  }, []);

  const hasSecondary = data.some((d) => d.secondary !== undefined);

  return (
    <div ref={ref}>
      <div className="relative flex items-end gap-2 sm:gap-3" style={{ height }}>
        {[0, 25, 50, 75, 100].map((p) => (
          <div
            key={p}
            className="pointer-events-none absolute right-0 left-0 border-t border-dashed border-white/[0.06]"
            style={{ bottom: `${p}%` }}
          />
        ))}
        {data.map((d) => (
          <div key={d.label} className="group relative z-10 flex h-full flex-1 items-end justify-center gap-1">
            <div
              data-bar
              title={`${primaryLabel}: ${valuePrefix}${d.primary}${valueSuffix}`}
              className="w-full max-w-5 rounded-t-md bg-gradient-to-t from-brand-600 to-brand-300 transition-[filter] group-hover:brightness-125"
              style={{ height: `${(d.primary / max) * 100}%` }}
            />
            {d.secondary !== undefined && (
              <div
                data-bar
                title={`${secondaryLabel}: ${valuePrefix}${d.secondary}${valueSuffix}`}
                className="w-full max-w-5 rounded-t-md bg-gradient-to-t from-blue-700/70 to-blue-400/70"
                style={{ height: `${(d.secondary / max) * 100}%` }}
              />
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2 sm:gap-3">
        {data.map((d) => (
          <span key={d.label} className="flex-1 text-center text-[10px] text-slate-500">
            {d.label}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-4 text-[11px] text-slate-400">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-brand-400" />
          {primaryLabel}
        </span>
        {hasSecondary && (
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm bg-blue-400" />
            {secondaryLabel}
          </span>
        )}
      </div>
    </div>
  );
}
