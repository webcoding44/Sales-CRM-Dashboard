import { ArrowDown, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface DeltaProps {
  value: number;
  className?: string;
}

/** Percentage change indicator (green up / red down). */
export function Delta({ value, className }: DeltaProps) {
  const positive = value >= 0;
  const Icon = positive ? ArrowUp : ArrowDown;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 text-[11px] font-semibold",
        positive ? "text-emerald-400" : "text-red-400",
        className,
      )}
    >
      <Icon className="h-3 w-3" strokeWidth={3} />
      {Math.abs(value).toFixed(1)}%
    </span>
  );
}
