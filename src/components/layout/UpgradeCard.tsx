import { Rocket } from "lucide-react";

export function UpgradeCard() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-brand-400/20 bg-gradient-to-br from-brand-500/15 via-ink-800 to-ink-850 p-3.5">
      <div className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full bg-brand-400/20 blur-2xl" />
      <div className="relative flex items-center gap-2 text-[12px] font-semibold text-white">
        <Rocket className="h-4 w-4 text-brand-300" />
        Upgrade Plan
      </div>
      <p className="relative mt-1.5 text-[11px] leading-snug text-slate-400">
        Unlock advanced analytics and customizations.
      </p>
      <button
        type="button"
        className="relative mt-3 h-8 w-full rounded-lg bg-gradient-to-b from-brand-400 to-brand-600 text-[11px] font-semibold text-ink-950 shadow-[0_8px_20px_-8px_rgba(20,184,166,0.8)] transition-all hover:brightness-110 active:scale-[0.97]"
      >
        Upgrade Now
      </button>
    </div>
  );
}
