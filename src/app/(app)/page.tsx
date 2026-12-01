import { DealsPipeline } from "@/components/dashboard/DealsPipeline";
import { FollowUpReminders } from "@/components/dashboard/FollowUpReminders";
import { KpiGrid } from "@/components/dashboard/KpiGrid";
import { LeadsOverview } from "@/components/dashboard/LeadsOverview";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { RevenueForecast } from "@/components/dashboard/RevenueForecast";
import { SalesTargetProgress } from "@/components/dashboard/SalesTargetProgress";
import { TeamPerformance } from "@/components/dashboard/TeamPerformance";
import { KPIS } from "@/data/dashboard";

export default function DashboardPage() {
  return (
    <div className="space-y-4">
      <KpiGrid items={KPIS} />

      <div className="grid gap-4 xl:grid-cols-12">
        <div className="xl:col-span-9">
          <DealsPipeline />
        </div>
        <div className="xl:col-span-3">
          <FollowUpReminders />
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-12">
        <div className="flex flex-col gap-4 xl:col-span-9">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[0.95fr_1fr_1.25fr]">
            <SalesTargetProgress />
            <TeamPerformance />
            <div className="md:col-span-2 xl:col-span-1">
              <RevenueForecast />
            </div>
          </div>
          <LeadsOverview />
        </div>
        <div className="xl:col-span-3">
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}
