"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  Compass,
  LayoutDashboard,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { AccentMark } from "./icons";

type OrbitProduct = {
  name: string;
  icon: LucideIcon;
};

/** Our own-built products, each with a symbol designated from what it is. */
const PRODUCTS: OrbitProduct[] = [
  { name: "QForce AI", icon: ShieldCheck },
  { name: "Ask Navi", icon: Compass },
  { name: "NForce Arena", icon: LayoutDashboard },
  { name: "AIKTRA", icon: Zap },
];

/** One full revolution, seconds. Slow enough to read each name as it comes round. */
const DURATION = 36;

/**
 * ProductOrbit — the four products ride a circular path and rotate from one to
 * the next, continuously. The ring spins; each card counter-spins so its name
 * stays upright. Framer writes an inline transform, so the card's centering
 * translate lives on a static parent and only the rotation is animated (never
 * the two on one element). Respects prefers-reduced-motion (settles, no spin).
 */
export default function ProductOrbit({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const n = PRODUCTS.length;

  const spin = reduce
    ? undefined
    : { rotate: 360 };
  const spinBack = (angle: number) =>
    reduce ? undefined : { rotate: [-angle, -angle - 360] };
  const loop = reduce
    ? undefined
    : { repeat: Infinity, ease: "linear" as const, duration: DURATION };

  return (
    <div
      className={`relative aspect-square ${className}`}
      role="img"
      aria-label="NForce One products orbiting: QForce AI, Ask Navi, NForce Arena, AIKTRA"
    >
      {/* Orbit path + bold accent arcs, echoing the design's heavy strokes */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full -rotate-90"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="38" stroke="#080808" strokeOpacity="0.12" strokeWidth="0.6" />
        {/* two heavy arc segments on the outer edge */}
        <circle
          cx="50"
          cy="50"
          r="38"
          stroke="#080808"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="30 89.4"
          strokeDashoffset="-6"
        />
        <circle
          cx="50"
          cy="50"
          r="38"
          stroke="#080808"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="22 97.4"
          strokeDashoffset="-125"
        />
      </svg>

      {/* Center signature mark */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <AccentMark className="h-4 w-4 text-accent" />
      </div>

      {/* The spinning ring carries the product cards */}
      <motion.div
        className="absolute inset-0"
        animate={spin}
        transition={loop}
        style={{ transformOrigin: "50% 50%" }}
      >
        {PRODUCTS.map((p, i) => {
          const angle = (360 / n) * i;
          const Icon = p.icon;
          return (
            // Spoke: static rotation places the card at its angle on the ring.
            <div
              key={p.name}
              className="absolute inset-0"
              style={{ transform: `rotate(${angle}deg)` }}
            >
              {/* Anchor point on the ring (top-center), then center the card on it */}
              <div className="absolute left-1/2 top-[12%]">
                <div className="-translate-x-1/2 -translate-y-1/2">
                  {/* Card: only the counter-rotation is animated here */}
                  <motion.div
                    animate={spinBack(angle)}
                    transition={loop}
                    style={reduce ? { rotate: -angle } : undefined}
                    className="relative flex aspect-square w-[clamp(84px,8.5vw,112px)] flex-col items-center justify-center gap-1.5 rounded-full border border-ink/10 bg-paper px-2 text-center shadow-[0_14px_34px_-20px_rgba(8,8,8,0.55)]"
                  >
                    <AccentMark className="absolute left-1/2 top-2 h-2 w-2 -translate-x-1/2 text-accent" />
                    <Icon
                      className="mt-1.5 h-[18px] w-[18px] text-ink/70"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span className="text-[clamp(9.5px,0.72vw,11px)] font-extrabold leading-[1.1] tracking-[-0.01em] text-ink">
                      {p.name}
                    </span>
                  </motion.div>
                </div>
              </div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
