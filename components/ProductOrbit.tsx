"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  Trophy,
  Zap,
  ListChecks,
  Eye,
  Clock,
  Shirt,
  type LucideIcon,
} from "lucide-react";
import { AccentMark } from "./icons";

type OrbitProduct = {
  name: string;
  icon: LucideIcon;
};

/** Every own-built product, each with a symbol designated from what it is. */
const PRODUCTS: OrbitProduct[] = [
  { name: "QForce AI", icon: ShieldCheck },
  { name: "NForce Arena", icon: Trophy },
  { name: "AIKTRA", icon: Zap },
  { name: "NForce Traction", icon: ListChecks },
  { name: "NForce Sync", icon: Eye },
  { name: "NForce Pulse", icon: Clock },
  { name: "Modozo", icon: Shirt },
];

/** One full revolution, seconds. Slow enough to read each name as it comes round. */
const DURATION = 56;

/**
 * ProductOrbit — the products ride a circular path and rotate from one to the next,
 * continuously. They are spaced evenly around the WHOLE ring, but only the LEFT HALF
 * is shown: the circle's centre sits on the right edge of this box, so the right half
 * bleeds off and is clipped away. Cards swing past that seam, disappear, and come
 * round again, reading as a vertical scroll of product names along the visible arc.
 * Spacing therefore comes from the full-circle distribution, never from cramming
 * every node onto the visible arc.
 *
 * The ring spins; each card counter-spins so its name stays upright. Framer writes an
 * inline transform, so the card's centering translate lives on a static parent and
 * only the rotation is animated (never the two on one element). Respects
 * prefers-reduced-motion (settles, no spin).
 */
export default function ProductOrbit({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const n = PRODUCTS.length;

  const spin = reduce ? undefined : { rotate: 360 };
  const spinBack = (angle: number) =>
    reduce ? undefined : { rotate: [-angle, -angle - 360] };
  const loop = reduce
    ? undefined
    : { repeat: Infinity, ease: "linear" as const, duration: DURATION };

  return (
    <div
      className={`relative aspect-[1/2] overflow-hidden ${className}`}
      role="img"
      aria-label={`NForce One products orbiting: ${PRODUCTS.map((p) => p.name).join(", ")}`}
    >
      {/* Full-circle 'world' whose centre sits on the right edge of the box, so
          only the left half is visible; the rest is clipped by overflow-hidden. */}
      <div className="absolute right-0 top-1/2 aspect-square w-[200%] -translate-y-1/2 translate-x-1/2">
        {/* Orbit path + bold accent arc, echoing the design's heavy strokes */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full -rotate-90"
          fill="none"
          aria-hidden="true"
        >
          {/* One broad arc tracing the visible left half of the ring (round caps). */}
          <circle
            cx="50"
            cy="50"
            r="38"
            stroke="#292929"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="111.4 127.4"
            strokeDashoffset="-123.4"
          />
        </svg>

        {/* Center signature mark (sits on the seam / right edge) */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <AccentMark className="h-4 w-4 text-[#B5121B]" />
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
                      className="group/node relative flex aspect-square w-[clamp(84px,8.5vw,112px)] flex-col items-center justify-center gap-1.5 rounded-full border border-[#E3E3E3] bg-white px-2 text-center shadow-[0_14px_34px_-20px_rgba(8,8,8,0.55)] transition-colors duration-300 hover:border-[#B5121B] hover:bg-[#FFF1F1]"
                    >
                      <AccentMark className="absolute left-1/2 top-2 h-2 w-2 -translate-x-1/2 text-[#B5121B]" />
                      <Icon
                        className="mt-1.5 h-[18px] w-[18px] text-[#414141] transition-colors duration-300 group-hover/node:text-[#B5121B]"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                      <span className="text-[clamp(9.5px,0.72vw,11px)] font-extrabold leading-[1.1] tracking-[-0.01em] text-[#171717]">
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
    </div>
  );
}
