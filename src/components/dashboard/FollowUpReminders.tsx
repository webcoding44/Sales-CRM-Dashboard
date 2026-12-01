import { Card } from "@/components/ui/Card";
import { REMINDERS } from "@/data/dashboard";
import { TONES } from "@/lib/tones";
import { cn } from "@/lib/utils";

export function FollowUpReminders() {
  return (
    <Card title="Follow-up Reminders" action={{ label: "View all", href: "/activities" }}>
      <ul className="space-y-1.5">
        {REMINDERS.map((reminder) => {
          const tone = TONES[reminder.tone];
          const Icon = reminder.icon;
          return (
            <li
              key={reminder.id}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-white/[0.05] bg-ink-900/50 p-2 transition-all duration-200 hover:translate-x-0.5 hover:border-brand-400/30 hover:bg-ink-800/70"
            >
              <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-md", tone.bg, tone.text)}>
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-medium text-slate-100">{reminder.title}</p>
                <p className="truncate text-[10px] text-slate-500">{reminder.subtitle}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className={cn("text-[10px]", reminder.overdue ? "font-semibold text-red-400" : "text-slate-300")}>
                  {reminder.date}
                </p>
                <p className={cn("text-[10px]", reminder.overdue ? "text-red-400" : "text-slate-500")}>{reminder.time}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
