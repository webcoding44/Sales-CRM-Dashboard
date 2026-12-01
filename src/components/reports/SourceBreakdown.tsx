import { DonutChart } from "@/components/charts/DonutChart";
import { Card } from "@/components/ui/Card";
import { REVENUE_BY_SOURCE } from "@/data/analytics";

export function SourceBreakdown() {
  return (
    <Card title="Revenue by Source">
      <div className="flex flex-col items-center gap-5 py-2 sm:flex-row sm:justify-center">
        <DonutChart segments={REVENUE_BY_SOURCE} size={150} thickness={24}>
          <span className="text-[10px] text-slate-500">Total</span>
          <span className="text-lg font-bold text-white">$1.25M</span>
        </DonutChart>
        <ul className="w-full max-w-[200px] space-y-2.5 text-[12px]">
          {REVENUE_BY_SOURCE.map((s) => (
            <li key={s.label} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
              <span className="flex-1 text-slate-300">{s.label}</span>
              <span className="font-semibold text-white tabular-nums">{s.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
