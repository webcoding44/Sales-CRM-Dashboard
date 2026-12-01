"use client";

import gsap from "gsap";
import { useGsapScope } from "@/hooks/useGsapScope";

interface CountUpProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  delay?: number;
  className?: string;
}

/** Animated number. Server-renders the final value, then counts up on mount. */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1.6,
  delay = 0.2,
  className,
}: CountUpProps) {
  const format = (n: number) =>
    `${prefix}${n.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix}`;

  const ref = useGsapScope<HTMLSpanElement>(
    (el) => {
      const counter = { n: 0 };
      el.textContent = format(0);
      gsap.to(counter, {
        n: value,
        duration,
        delay,
        ease: "power3.out",
        onUpdate: () => {
          el.textContent = format(counter.n);
        },
        onComplete: () => {
          el.textContent = format(value);
        },
      });
    },
    [value],
  );

  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  );
}
