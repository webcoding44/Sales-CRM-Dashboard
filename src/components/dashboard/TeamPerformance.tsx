import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { TEAM } from "@/data/dashboard";
import { formatCurrency } from "@/lib/utils";

export function TeamPerformance() {
  return (
    <Card title="Team Performance" action={{ label: "View report", href: "/reports" }} className="h-full">
      <ul className="space-y-2.5">
        {TEAM.map((member) => (
          <li key={member.id} className="group">
            <div className="flex items-center gap-2.5">
              <Avatar name={member.name} size="sm" />
              <span className="min-w-0 flex-1 truncate text-[12px] font-medium text-slate-100">{member.name}</span>
              <span className="text-[11px] text-slate-300 tabular-nums">{formatCurrency(member.amount / 1000)}K</span>
              <span className="w-8 text-right text-[11px] text-slate-400 tabular-nums">{member.attainment}%</span>
            </div>
            <ProgressBar value={member.attainment} className="mt-1.5 ml-[42px] w-auto" />
          </li>
        ))}
      </ul>
    </Card>
  );
}
