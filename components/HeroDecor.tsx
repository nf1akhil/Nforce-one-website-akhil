"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "./reducedMotion";
import { AccentMark } from "./icons";

type Star = {
  top: string;
  left?: string;
  right?: string;
  size: number;
  delay: number;
  tone: "ink" | "accent";
};

// Stars live in the margins and the open gap below the hands — never on the
// centered headline / description column (roughly 30%–70% horizontally).
const STARS: Star[] = [
  { top: "24%", left: "6.5%", size: 24, delay: 0, tone: "ink" },
  { top: "40%", left: "10%", size: 13, delay: 0.6, tone: "ink" },
  { top: "30%", right: "12%", size: 16, delay: 0.3, tone: "ink" },
  { top: "46%", right: "7%", size: 12, delay: 0.9, tone: "accent" },
  { top: "67%", left: "7%", size: 13, delay: 1.1, tone: "ink" },
  { top: "70%", right: "13%", size: 11, delay: 1.4, tone: "ink" },
  { top: "63%", left: "49%", size: 13, delay: 0.5, tone: "ink" },
];

export default function HeroDecor() {
  const reduce = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      aria-hidden="true"
    >
      {/* Thin elliptical orbital paths */}
      <motion.svg
        className="absolute left-1/2 top-[50%] h-[120%] w-[130%] -translate-x-1/2 -translate-y-1/2 text-ink"
        viewBox="0 0 1600 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.4 }}
      >
        <motion.g
          style={{ transformOrigin: "800px 450px" }}
          animate={reduce ? undefined : { rotate: [0, 360] }}
          transition={{ duration: 160, ease: "linear", repeat: Infinity }}
          stroke="currentColor"
          strokeWidth={1}
          opacity={0.09}
        >
          <ellipse cx="800" cy="450" rx="720" ry="250" />
          <ellipse
            cx="800"
            cy="450"
            rx="560"
            ry="330"
            transform="rotate(-12 800 450)"
          />
          <ellipse
            cx="800"
            cy="450"
            rx="400"
            ry="180"
            transform="rotate(8 800 450)"
          />
        </motion.g>
      </motion.svg>

      {/* Four-point stars, gently twinkling */}
      {STARS.map((s, i) => (
        <motion.span
          key={i}
          className={`absolute ${s.tone === "accent" ? "text-accent" : "text-ink/70"}`}
          style={{ top: s.top, left: s.left, right: s.right }}
          initial={reduce ? false : { opacity: 0, scale: 0.6 }}
          animate={
            reduce
              ? { opacity: 0.7 }
              : { opacity: [0.35, 0.95, 0.35], scale: [0.85, 1, 0.85] }
          }
          transition={
            reduce
              ? undefined
              : {
                  duration: 3.6,
                  delay: s.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        >
          <AccentMark style={{ width: s.size, height: s.size }} />
        </motion.span>
      ))}
    </div>
  );
}
