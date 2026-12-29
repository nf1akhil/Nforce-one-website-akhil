"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "./reducedMotion";

/** House load ease — exponential ease-out, matching the hero and section reveals. */
export const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Quiet fade-up as the element scrolls into view. Mirrors the reveal used in
 * InnovationServices so the appended homepage sections move the same way, and
 * settles with no animation under prefers-reduced-motion.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 22,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
