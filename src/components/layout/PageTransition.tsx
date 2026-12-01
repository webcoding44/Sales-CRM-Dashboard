"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGsapScope } from "@/hooks/useGsapScope";

/**
 * Staggered entrance for every element marked with `data-animate`.
 * Re-runs on each route change so every page feels alive.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const ref = useGsapScope<HTMLDivElement>((el) => {
    gsap.from(el.querySelectorAll("[data-animate]"), {
      opacity: 0,
      y: 26,
      scale: 0.985,
      duration: 0.75,
      stagger: 0.06,
      ease: "power3.out",
      clearProps: "transform,opacity",
    });
  }, [pathname]);

  return <div ref={ref}>{children}</div>;
}
