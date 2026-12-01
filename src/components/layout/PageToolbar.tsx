import { CalendarDays, ChevronDown } from "lucide-react";
import { NewMenu } from "./NewMenu";

/** Date range selector + global "New" action, shown at the top of every page. */
export function PageToolbar() {
  return (
    <div className="flex items-center justify-end gap-3 py-4">
      <button
        type="button"
        className="flex h-9 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 text-[12px] text-slate-200 transition-colors hover:border-brand-400/40"
      >
        <CalendarDays className="h-3.5 w-3.5 text-slate-400" />
        May 12 – May 18, 2025
        <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
      </button>
      <NewMenu />
    </div>
  );
}
