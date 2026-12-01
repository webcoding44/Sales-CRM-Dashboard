"use client";

import { useState, type DragEvent } from "react";
import { ChevronRight, DollarSign, GripVertical, Scale, Trophy, TrendingUp } from "lucide-react";
import gsap from "gsap";
import { Avatar } from "@/components/ui/Avatar";
import { CompanyLogo } from "@/components/ui/CompanyLogo";
import { StatTile } from "@/components/ui/StatTile";
import { DEALS, STAGE_META } from "@/data/crm";
import { useGsapScope } from "@/hooks/useGsapScope";
import { TONES } from "@/lib/tones";
import { cn, formatCurrency } from "@/lib/utils";
import type { Deal, StageKey, Tone } from "@/types";

const LOGO_TONES: Tone[] = ["blue", "teal", "purple", "red", "pink", "amber", "green"];

export function DealsBoard() {
  const [deals, setDeals] = useState<Deal[]>(DEALS);
  const [dragging, setDragging] = useState<string | null>(null);
  const [over, setOver] = useState<StageKey | null>(null);
  const [lastMoved, setLastMoved] = useState<string | null>(null);

  // Pop animation on the card that just changed stage
  const boardRef = useGsapScope<HTMLDivElement>((el) => {
    if (!lastMoved) return;
    gsap.fromTo(
      el.querySelector(`[data-deal="${lastMoved}"]`),
      { scale: 0.88, opacity: 0.4 },
      { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2.5)" },
    );
  }, [lastMoved, deals]);

  const moveDeal = (id: string, stage: StageKey) => {
    setDeals((current) =>
      current.map((deal) =>
        deal.id === id
          ? { ...deal, stage, probability: stage === "closed-won" ? 100 : deal.probability }
          : deal,
      ),
    );
    setLastMoved(id);
  };

  const advance = (deal: Deal) => {
    const index = STAGE_META.findIndex((s) => s.key === deal.stage);
    const next = STAGE_META[index + 1];
    if (next) moveDeal(deal.id, next.key);
  };

  const onDrop = (event: DragEvent, stage: StageKey) => {
    event.preventDefault();
    const id = event.dataTransfer.getData("text/plain") || dragging;
    if (id) moveDeal(id, stage);
    setDragging(null);
    setOver(null);
  };

  const open = deals.filter((d) => d.stage !== "closed-won");
  const openValue = open.reduce((s, d) => s + d.amount, 0);
  const weighted = open.reduce((s, d) => s + (d.amount * d.probability) / 100, 0);
  const won = deals.filter((d) => d.stage === "closed-won");
  const wonValue = won.reduce((s, d) => s + d.amount, 0);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile label="Open Pipeline" value={formatCurrency(openValue, true)} icon={DollarSign} tone="teal" />
        <StatTile label="Weighted Forecast" value={formatCurrency(weighted, true)} icon={Scale} tone="blue" />
        <StatTile label="Avg. Deal Size" value={formatCurrency(Math.round(deals.reduce((s, d) => s + d.amount, 0) / deals.length), true)} icon={TrendingUp} tone="amber" />
        <StatTile label="Closed Won" value={formatCurrency(wonValue, true)} icon={Trophy} tone="green" />
      </div>

      <div ref={boardRef} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {STAGE_META.map((stage) => {
          const items = deals.filter((d) => d.stage === stage.key);
          const total = items.reduce((s, d) => s + d.amount, 0);
          const tone = TONES[stage.tone];

          return (
            <div
              key={stage.key}
              data-animate
              onDragOver={(e) => {
                e.preventDefault();
                setOver(stage.key);
              }}
              onDragLeave={() => setOver((cur) => (cur === stage.key ? null : cur))}
              onDrop={(e) => onDrop(e, stage.key)}
              className={cn(
                "surface flex min-h-[420px] flex-col overflow-hidden transition-all duration-200",
                over === stage.key && "border-brand-400/60 shadow-[0_0_0_1px_rgba(45,212,191,0.4),0_0_40px_-10px_rgba(45,212,191,0.5)]",
              )}
            >
              <div className={cn("h-[3px]", tone.solid)} />
              <div className="flex items-center justify-between px-3.5 pt-3 pb-2">
                <div>
                  <p className="text-[13px] font-semibold text-white">{stage.name}</p>
                  <p className="text-[11px] text-slate-500">{formatCurrency(total, true)}</p>
                </div>
                <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", tone.bg, tone.text)}>{items.length}</span>
              </div>

              <ul className="flex-1 space-y-2 px-2.5 pb-3">
                {items.map((deal, i) => (
                  <li
                    key={deal.id}
                    data-deal={deal.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/plain", deal.id);
                      e.dataTransfer.effectAllowed = "move";
                      setDragging(deal.id);
                    }}
                    onDragEnd={() => {
                      setDragging(null);
                      setOver(null);
                    }}
                    className={cn(
                      "group cursor-grab rounded-xl border border-white/[0.06] bg-ink-800/70 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400/30 active:cursor-grabbing",
                      dragging === deal.id && "opacity-40",
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <CompanyLogo name={deal.company} tone={LOGO_TONES[(i + deal.company.length) % LOGO_TONES.length]} size="md" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[12px] font-semibold text-slate-100">{deal.company}</p>
                        <p className="truncate text-[10px] text-slate-500">{deal.title}</p>
                      </div>
                      <GripVertical className="h-3.5 w-3.5 text-slate-600 group-hover:text-slate-400" />
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-[14px] font-bold text-white tabular-nums">{formatCurrency(deal.amount)}</span>
                      <span className="text-[10px] text-slate-500">{deal.probability}% · {deal.closeDate}</span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between">
                      <Avatar name={deal.owner} size="xs" />
                      {deal.stage !== "closed-won" && (
                        <button
                          type="button"
                          onClick={() => advance(deal)}
                          aria-label={`Move ${deal.company} to next stage`}
                          className="flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[10px] text-slate-500 transition-colors hover:bg-brand-400/10 hover:text-brand-300"
                        >
                          Advance <ChevronRight className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  </li>
                ))}
                {items.length === 0 && (
                  <li className="rounded-xl border border-dashed border-white/10 py-8 text-center text-[11px] text-slate-600">
                    Drop deals here
                  </li>
                )}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
