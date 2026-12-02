import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary:
    "bg-gradient-to-b from-brand-300 to-brand-500 text-ink-950 font-semibold shadow-[0_10px_26px_-12px_rgba(223,189,125,0.78)] hover:brightness-110",
  ghost:
    "border border-white/10 bg-white/[0.03] text-slate-200 hover:border-brand-400/40 hover:bg-white/[0.06]",
  danger: "border border-red-400/30 bg-red-400/10 text-red-300 hover:bg-red-400/20",
} as const;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof VARIANTS;
  size?: "sm" | "md";
  icon?: ReactNode;
}

export function Button({ variant = "primary", size = "md", icon, className, children, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl text-[12px] font-medium transition-all duration-200 active:scale-[0.97] disabled:opacity-50",
        size === "md" ? "h-9 px-4" : "h-8 px-3",
        VARIANTS[variant],
        className,
      )}
    >
      {icon}
      {children}
    </button>
  );
}
