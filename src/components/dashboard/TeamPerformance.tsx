import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { TEAM } from "@/data/dashboard";
import { formatCurrency } from "@/lib/utils";

export function TeamPerformance() {
  return (
    <Card title="Team Performance" action={{ label: "View report", href: "/reports" }} className="h-full">
      <ul className="space-y-2">
        {TEAM.map((member) => (
          <li key={member.id} className="group">
            <div className="flex items-center gap-2.5">
              <Avatar name={member.name} size="xs" />
              <span className="min-w-0 flex-1 truncate text-[11px] font-medium text-slate-100">{member.name}</span>
              <span className="text-[10px] text-slate-300 tabular-nums">{formatCurrency(member.amount / 1000)}K</span>
              <span className="w-8 text-right text-[10px] text-slate-400 tabular-nums">{member.attainment}%</span>
            </div>
            <ProgressBar value={member.attainment} className="mt-1 ml-[34px] w-auto" />
          </li>
        ))}
      </ul>
    </Card>
  );
}
