import { KpiGrid } from "@/components/dashboard/KpiGrid";
import { TeamPerformance } from "@/components/dashboard/TeamPerformance";
import { ConversionFunnel } from "@/components/reports/ConversionFunnel";
import { RevenueChart } from "@/components/reports/RevenueChart";
import { SourceBreakdown } from "@/components/reports/SourceBreakdown";
import { REPORT_KPIS } from "@/data/analytics";

export default function ReportsPage() {
  return (
    <div className="space-y-4">
      <KpiGrid items={REPORT_KPIS} />
      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <RevenueChart />
        <SourceBreakdown />
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <ConversionFunnel />
        <TeamPerformance />
      </div>
    </div>
  );
}
