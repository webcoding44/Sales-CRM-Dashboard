"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { Card } from "@/components/ui/Card";
import { CALENDAR_EVENTS } from "@/data/crm";
import { useGsapScope } from "@/hooks/useGsapScope";
import { buildMonthGrid, formatLongDate, formatMonth } from "@/lib/calendar";
import { TONES } from "@/lib/tones";
import { cn } from "@/lib/utils";
import type { CalendarEvent } from "@/types";

const TODAY = "2025-05-13";
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function EventRow({ event }: { event: CalendarEvent }) {
  const t = TONES[event.tone];
  return (
    <li className="flex items-center gap-3 rounded-lg border border-white/[0.05] bg-ink-900/50 p-2.5 transition-all hover:translate-x-0.5 hover:border-brand-400/30">
      <span className={cn("h-8 w-1 rounded-full", t.solid)} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[12px] font-medium text-slate-100">{event.title}</p>
        <p className="truncate text-[11px] text-slate-500">{event.subtitle}</p>
      </div>
      <span className="shrink-0 text-[11px] text-slate-400">{event.time}</span>
    </li>
  );
}

export function CalendarView() {
  const [cursor, setCursor] = useState({ year: 2025, month: 4 });
  const [selected, setSelected] = useState(TODAY);

  const cells = useMemo(() => buildMonthGrid(cursor.year, cursor.month), [cursor]);
  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    CALENDAR_EVENTS.forEach((e) => map.set(e.date, [...(map.get(e.date) ?? []), e]));
    return map;
  }, []);

  const gridRef = useGsapScope<HTMLDivElement>((el) => {
    gsap.from(el.querySelectorAll("button"), {
      opacity: 0,
      scale: 0.85,
      duration: 0.4,
      stagger: { each: 0.01, from: "start" },
      ease: "power2.out",
      clearProps: "transform,opacity",
    });
  }, [cursor]);

  const shiftMonth = (delta: number) =>
    setCursor(({ year, month }) => {
      const date = new Date(Date.UTC(year, month + delta, 1));
      return { year: date.getUTCFullYear(), month: date.getUTCMonth() };
    });

  const upcoming = CALENDAR_EVENTS.filter((e) => e.date >= TODAY).slice(0, 5);
  const dayEvents = eventsByDate.get(selected) ?? [];

  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_22rem]">
      <Card
        title={formatMonth(cursor.year, cursor.month)}
        headerRight={
          <div className="flex items-center gap-1">
            <button type="button" aria-label="Previous month" onClick={() => shiftMonth(-1)} className="rounded-md border border-white/10 p-1.5 text-slate-300 transition-colors hover:border-brand-400/40 hover:text-white">
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button type="button" onClick={() => { setCursor({ year: 2025, month: 4 }); setSelected(TODAY); }} className="rounded-md border border-white/10 px-2.5 py-1 text-[11px] text-slate-300 transition-colors hover:border-brand-400/40 hover:text-white">
              Today
            </button>
            <button type="button" aria-label="Next month" onClick={() => shiftMonth(1)} className="rounded-md border border-white/10 p-1.5 text-slate-300 transition-colors hover:border-brand-400/40 hover:text-white">
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        }
      >
        <div className="grid grid-cols-7 gap-1.5 pb-1.5">
          {WEEKDAYS.map((d) => (
            <span key={d} className="text-center text-[10px] font-medium tracking-wider text-slate-500 uppercase">
              {d}
            </span>
          ))}
        </div>
        <div ref={gridRef} className="grid grid-cols-7 gap-1.5">
          {cells.map((cell) => {
            const events = eventsByDate.get(cell.iso) ?? [];
            const isSelected = selected === cell.iso;
            return (
              <button
                key={cell.iso}
                type="button"
                onClick={() => setSelected(cell.iso)}
                className={cn(
                  "flex min-h-[78px] flex-col items-start gap-1 rounded-lg border p-1.5 text-left transition-all duration-200 hover:border-brand-400/40 hover:bg-white/[0.04]",
                  cell.inMonth ? "border-white/[0.06] bg-ink-900/50" : "border-transparent bg-transparent opacity-40",
                  isSelected && "border-brand-400/70 bg-brand-400/10 shadow-[0_0_24px_-8px_rgba(45,212,191,0.6)]",
                )}
              >
                <span
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-medium",
                    cell.iso === TODAY ? "bg-brand-400 text-ink-950" : "text-slate-300",
                  )}
                >
                  {cell.day}
                </span>
                <span className="hidden w-full space-y-0.5 sm:block">
                  {events.slice(0, 2).map((e) => (
                    <span key={e.id} className={cn("block truncate rounded px-1 py-px text-[9px]", TONES[e.tone].bg, TONES[e.tone].text)}>
                      {e.title}
                    </span>
                  ))}
                  {events.length > 2 && <span className="block text-[9px] text-slate-500">+{events.length - 2} more</span>}
                </span>
                {events.length > 0 && (
                  <span className="flex gap-0.5 sm:hidden">
                    {events.slice(0, 3).map((e) => (
                      <span key={e.id} className={cn("h-1.5 w-1.5 rounded-full", TONES[e.tone].solid)} />
                    ))}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </Card>

      <div className="space-y-4">
        <Card title={formatLongDate(selected)}>
          {dayEvents.length > 0 ? (
            <ul className="space-y-2">
              {dayEvents.map((e) => (
                <EventRow key={e.id} event={e} />
              ))}
            </ul>
          ) : (
            <p className="py-6 text-center text-[12px] text-slate-500">Nothing scheduled — enjoy the focus time.</p>
          )}
        </Card>
        <Card title="Upcoming">
          <ul className="space-y-2">
            {upcoming.map((e) => (
              <EventRow key={e.id} event={e} />
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
