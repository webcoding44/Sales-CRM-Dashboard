"use client";

import gsap from "gsap";
import { Card } from "@/components/ui/Card";
import { FUNNEL_STEPS } from "@/data/analytics";
import { useGsapScope } from "@/hooks/useGsapScope";

export function ConversionFunnel() {
  const ref = useGsapScope<HTMLUListElement>((el) => {
    gsap.from(el.querySelectorAll("[data-funnel]"), {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 1,
      delay: 0.4,
      stagger: 0.12,
      ease: "power3.out",
    });
  }, []);

  return (
    <Card title="Conversion Funnel">
      <ul ref={ref} className="space-y-3">
        {FUNNEL_STEPS.map((step, i) => (
          <li key={step.label}>
            <div className="mb-1 flex items-center justify-between text-[12px]">
              <span className="text-slate-300">{step.label}</span>
              <span className="text-slate-400 tabular-nums">
                <span className="font-semibold text-white">{step.value}</span> · {step.percent}%
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                data-funnel
                className="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-300"
                style={{ width: `${step.percent}%`, opacity: 1 - i * 0.12 }}
              />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
