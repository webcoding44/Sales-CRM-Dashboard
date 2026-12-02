import { CalendarDays } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { CountUp } from "@/components/ui/CountUp";
import { RadialProgress } from "@/components/charts/RadialProgress";
import { SALES_TARGET } from "@/data/dashboard";

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] text-slate-500">{label}</p>
      <p className="text-[15px] font-bold text-white tabular-nums">{value}</p>
    </div>
  );
}

export function SalesTargetProgress() {
  const { percent, target, achieved, remaining, period } = SALES_TARGET;

  return (
    <Card title="Sales Target Progress" className="h-full">
      <div className="flex h-full flex-col justify-between gap-3">
        <div className="flex items-center gap-4">
          <RadialProgress value={percent} size={108} thickness={10}>
            <CountUp value={percent} suffix="%" className="text-[26px] leading-none font-bold text-white" />
            <span className="mt-1 text-[10px] text-slate-400">of ${target.toFixed(2)}M</span>
          </RadialProgress>
          <div className="space-y-2.5">
            <Stat label="Current Achievement" value={`$${achieved.toFixed(2)}M`} />
            <Stat label="Target" value={`$${target.toFixed(2)}M`} />
            <Stat label="Remaining" value={`$${Math.round(remaining * 1000)}K`} />
          </div>
        </div>
        <p className="flex items-center gap-2 text-[11px] text-slate-500">
          <CalendarDays className="h-3.5 w-3.5" />
          {period}
        </p>
      </div>
    </Card>
  );
}
