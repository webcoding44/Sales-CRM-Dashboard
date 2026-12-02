import { cn, hashString, initials } from "@/lib/utils";

const GRADIENTS = [
  "from-amber-200 to-yellow-700",
  "from-stone-300 to-stone-600",
  "from-emerald-300 to-emerald-800",
  "from-orange-200 to-orange-700",
  "from-slate-300 to-slate-700",
  "from-lime-200 to-green-800",
];

const SIZES = {
  xs: "h-6 w-6 text-[9px]",
  sm: "h-8 w-8 text-[11px]",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-lg",
} as const;

interface AvatarProps {
  name: string;
  size?: keyof typeof SIZES;
  className?: string;
}

export function Avatar({ name, size = "sm", className }: AvatarProps) {
  const gradient = GRADIENTS[hashString(name) % GRADIENTS.length];

  return (
    <span
      aria-label={name}
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center rounded-full bg-gradient-to-br font-semibold text-white ring-2 ring-brand-300/15",
        gradient,
        SIZES[size],
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}
