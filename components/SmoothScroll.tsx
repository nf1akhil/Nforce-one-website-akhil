"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Site-wide smooth scrolling. Eases the scroll and lowers the wheel speed so the
 * page glides slowly from top to bottom instead of jumping with each wheel tick.
 *
 * Tuning knobs:
 *   WHEEL_MULTIPLIER — lower = slower per wheel tick (1 = native speed).
 *   LERP            — lower = longer, smoother glide to the target position.
 *
 * Disabled entirely under prefers-reduced-motion, so it never fights the OS
 * accessibility setting the rest of the site already honors.
 */
const WHEEL_MULTIPLIER = 0.6;
const LERP = 0.075;

export default function SmoothScroll() {
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const lenis = new Lenis({
      lerp: LERP,
      wheelMultiplier: WHEEL_MULTIPLIER,
      smoothWheel: true,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return null;
}
