"use client";

import { useEffect, useLayoutEffect, useRef, type DependencyList, type RefObject } from "react";
import gsap from "gsap";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Runs a GSAP setup callback inside a scoped `gsap.context`, so selectors are
 * limited to the returned ref and every tween is reverted on unmount / re-run.
 * The scope element is handed to the callback for convenience.
 */
export function useGsapScope<T extends Element = HTMLDivElement>(
  setup: (element: T) => void,
  deps: DependencyList = [],
): RefObject<T | null> {
  const scope = useRef<T>(null);

  useIsomorphicLayoutEffect(() => {
    const element = scope.current;
    if (!element || prefersReducedMotion()) return;
    const ctx = gsap.context(() => setup(element), element);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scope;
}
