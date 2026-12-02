import { DealsPipeline } from "@/components/dashboard/DealsPipeline";
import { FollowUpReminders } from "@/components/dashboard/FollowUpReminders";
import { KpiGrid } from "@/components/dashboard/KpiGrid";
import { LeadsOverview } from "@/components/dashboard/LeadsOverview";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { RevenueForecast } from "@/components/dashboard/RevenueForecast";
import { SalesTargetProgress } from "@/components/dashboard/SalesTargetProgress";
import { TeamPerformance } from "@/components/dashboard/TeamPerformance";
import { KPIS } from "@/data/dashboard";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="relative isolate overflow-hidden rounded-[22px] border border-brand-400/20 bg-[linear-gradient(112deg,rgba(49,57,46,0.96)_0%,rgba(27,34,29,0.98)_52%,rgba(19,24,22,0.96)_100%)] px-5 py-5 shadow-[0_30px_70px_-45px_rgba(0,0,0,0.95)] sm:px-7 sm:py-5">
        <div className="pointer-events-none absolute -top-32 right-[-3rem] -z-10 h-80 w-80 rounded-full bg-brand-400/10 blur-3xl" />
        <div className="pointer-events-none absolute right-[22%] bottom-[-8rem] -z-10 h-56 w-56 rounded-full bg-emerald-300/[0.05] blur-3xl" />
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-brand-300 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Weekly snapshot
            </p>
            <h2 className="text-[25px] leading-tight font-semibold tracking-[-0.04em] text-white sm:text-[30px]">
              Good momentum. <span className="text-brand-300">Bigger wins ahead.</span>
            </h2>
            <p className="mt-2 max-w-xl text-[12px] leading-5 text-slate-300 sm:text-[13px]">
              Your team is building a healthy pipeline. Here’s the latest view of your sales performance.
            </p>
          </div>
          <Link
            href="/reports"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-brand-300/25 bg-brand-300/[0.08] px-4 text-[11px] font-semibold text-brand-200 transition-colors hover:border-brand-300/45 hover:bg-brand-300/[0.14] sm:self-auto"
          >
            View insights
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      <KpiGrid items={KPIS} />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,2.2fr)_minmax(17rem,1fr)]">
        <div className="min-w-0">
          <DealsPipeline />
        </div>
        <div className="min-w-0">
          <FollowUpReminders />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,2.2fr)_minmax(17rem,1fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-[0.95fr_1fr_1.25fr]">
            <SalesTargetProgress />
            <TeamPerformance />
            <div className="md:col-span-2 xl:col-span-1">
              <RevenueForecast />
            </div>
          </div>
          <LeadsOverview />
        </div>
        <div className="min-w-0">
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}
