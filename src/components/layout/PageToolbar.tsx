import { CalendarDays, ChevronDown } from "lucide-react";
import { NewMenu } from "./NewMenu";

/** Date range selector + global "New" action, shown at the top of every page. */
export function PageToolbar() {
  return (
    <div className="flex items-center justify-end gap-2.5 py-5 sm:gap-3 sm:py-6">
      <button
        type="button"
        className="flex h-10 items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3.5 text-[11px] font-medium text-slate-300 transition-colors hover:border-brand-400/35 hover:bg-brand-400/[0.04] sm:px-4 sm:text-xs"
      >
        <CalendarDays className="h-3.5 w-3.5 text-brand-300" />
        May 12 – May 18, 2025
        <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
      </button>
      <NewMenu />
    </div>
  );
}
