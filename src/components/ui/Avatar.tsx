import { cn, hashString, initials } from "@/lib/utils";

const GRADIENTS = [
  "from-teal-400 to-cyan-600",
  "from-blue-400 to-indigo-600",
  "from-violet-400 to-fuchsia-600",
  "from-amber-400 to-orange-600",
  "from-rose-400 to-pink-600",
  "from-emerald-400 to-teal-600",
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
        "inline-flex shrink-0 select-none items-center justify-center rounded-full bg-gradient-to-br font-semibold text-white ring-2 ring-white/10",
        gradient,
        SIZES[size],
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}
