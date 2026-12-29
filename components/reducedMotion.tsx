"use client";

import { Fragment, useSyncExternalStore, type ReactNode } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Hydration-safe replacement for Framer's `useReducedMotion`. The server cannot
 * know the visitor's setting, so the first (hydration) render always reports
 * `false` to match the server HTML, then switches to the real value at once.
 * Always import this one; Framer's reads the setting during hydration and
 * causes "Hydration failed" errors for reduced-motion visitors.
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}

/**
 * Remounts the page when the setting resolves to "reduce", so every Framer
 * `initial` is read again with the right value instead of playing its entrance.
 */
export function ReducedMotionBoundary({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return <Fragment key={reduce ? "reduced" : "motion"}>{children}</Fragment>;
}
