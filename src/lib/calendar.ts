export interface DayCell {
  iso: string;
  day: number;
  inMonth: boolean;
}

/** Build a 6x7 grid of day cells for the given month (Sunday-first). */
export function buildMonthGrid(year: number, month: number): DayCell[] {
  const startOffset = new Date(Date.UTC(year, month, 1)).getUTCDay();

  return Array.from({ length: 42 }, (_, i) => {
    const date = new Date(Date.UTC(year, month, 1 - startOffset + i));
    return {
      iso: date.toISOString().slice(0, 10),
      day: date.getUTCDate(),
      inMonth: date.getUTCMonth() === month,
    };
  });
}

export function formatMonth(year: number, month: number): string {
  return new Date(Date.UTC(year, month, 1)).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatLongDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
