import { ChevronDown, Filter, MoreVertical } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { CompanyLogo } from "@/components/ui/CompanyLogo";
import { PIPELINE_STAGES } from "@/data/dashboard";
import { TONES } from "@/lib/tones";
import { cn } from "@/lib/utils";
import type { PipelineStage } from "@/types";

function StageColumn({ stage }: { stage: PipelineStage }) {
  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-white/[0.06] bg-ink-900/60">
      <div className={cn("h-[3px]", TONES[stage.tone].solid)} />
      <div className="px-3 pt-2.5 pb-2">
        <p className="text-[12px] font-semibold text-white">{stage.name}</p>
        <p className="text-[10px] text-slate-500">
          {stage.total} · {stage.dealCount} deals
        </p>
      </div>
      <ul className="space-y-1.5 px-2 pb-2">
        {stage.deals.map((deal) => (
          <li
            key={deal.id}
            className="group flex cursor-pointer items-center gap-2 rounded-lg border border-white/[0.05] bg-ink-800/70 p-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400/30 hover:bg-ink-700/80"
          >
            <CompanyLogo name={deal.company} tone={deal.tone} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-medium text-slate-100">{deal.company}</p>
              <p className="text-[10px] text-slate-500">{deal.amount}</p>
            </div>
            <MoreVertical className="h-3.5 w-3.5 shrink-0 text-slate-600 transition-colors group-hover:text-slate-300" />
          </li>
        ))}
      </ul>
      <Link
        href="/deals"
        className="mt-auto px-3 pb-3 text-[10px] text-slate-500 transition-colors hover:text-brand-300"
      >
        + {stage.moreDeals} more deals
      </Link>
    </div>
  );
}

export function DealsPipeline() {
  return (
    <Card
      title="Deals Pipeline"
      headerRight={
        <>
          <button
            type="button"
            className="flex h-7 items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-2.5 text-[11px] text-slate-300"
          >
            Sales Pipeline <ChevronDown className="h-3 w-3 text-slate-500" />
          </button>
          <button
            type="button"
            className="flex h-7 items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2.5 text-[11px] text-slate-300"
          >
            <Filter className="h-3 w-3 text-slate-500" /> Filter
          </button>
        </>
      }
    >
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {PIPELINE_STAGES.map((stage) => (
          <StageColumn key={stage.key} stage={stage} />
        ))}
      </div>
    </Card>
  );
}
