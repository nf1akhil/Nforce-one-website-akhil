"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  Code2,
  BrainCircuit,
  Workflow,
  ClipboardCheck,
  Infinity as InfinityIcon,
  Database,
  BarChart3,
  Layers,
  Smartphone,
  Bot,
  Headset,
  type LucideIcon,
} from "lucide-react";
import { AccentMark } from "./icons";

type OrbitService = {
  name: string;
  icon: LucideIcon;
};

/** Every service, each with a symbol designated from what it is. */
const SERVICES: OrbitService[] = [
  { name: "Quality Assurance", icon: ShieldCheck },
  { name: "Software Development", icon: Code2 },
  { name: "Artificial Intelligence", icon: BrainCircuit },
  { name: "Pega Development", icon: Workflow },
  { name: "Pega Testing", icon: ClipboardCheck },
  { name: "DevOps", icon: InfinityIcon },
  { name: "Database Management", icon: Database },
  { name: "Data Analytics", icon: BarChart3 },
  { name: "Big Data", icon: Layers },
  { name: "Digital Apps", icon: Smartphone },
  { name: "Intelligent RPA", icon: Bot },
  { name: "Managed IT", icon: Headset },
];

/** One full revolution, seconds. Slow enough to read each name as it comes round. */
const DURATION = 72;

/**
 * ServiceOrbit — the services ride a circular path and rotate from one to the next,
 * continuously. They are spaced evenly around the WHOLE ring, but only the LEFT HALF
 * is shown: the circle's centre sits on the right edge of this box, so the right half
 * bleeds off and is clipped away. Cards swing past that seam, disappear, and come
 * round again, reading as a vertical scroll of service names along the visible arc.
 * Spacing therefore comes from the full-circle distribution, never from cramming
 * every node onto the visible arc.
 *
 * The ring spins; each card counter-spins so its name stays upright. Framer writes an
 * inline transform, so the card's centering translate lives on a static parent and
 * only the rotation is animated (never the two on one element). Respects
 * prefers-reduced-motion (settles, no spin).
 */
export default function ServiceOrbit({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const n = SERVICES.length;

  const spin = reduce ? undefined : { rotate: 360 };
  const spinBack = (angle: number) =>
    reduce ? undefined : { rotate: [-angle, -angle - 360] };
  const loop = reduce
    ? undefined
    : { repeat: Infinity, ease: "linear" as const, duration: DURATION };

  return (
    <div
      className={`relative aspect-[3/5] overflow-hidden ${className}`}
      role="img"
      aria-label={`NForce One services orbiting: ${SERVICES.map((s) => s.name).join(", ")}`}
    >
      {/* Full-circle 'world' whose centre sits on the right edge of the box, so
          only the left half is visible; the rest is clipped by overflow-hidden. */}
      <div className="absolute right-0 top-1/2 aspect-square w-[215%] -translate-y-1/2 translate-x-1/2">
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
            strokeWidth="3.3"
            strokeLinecap="round"
            strokeDasharray="111.4 127.4"
            strokeDashoffset="-123.4"
          />
        </svg>

        {/* Center signature mark (sits on the seam / right edge) */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <AccentMark className="h-4 w-4 text-[#B5121B]" />
        </div>

        {/* The spinning ring carries the service cards */}
        <motion.div
          className="absolute inset-0"
          animate={spin}
          transition={loop}
          style={{ transformOrigin: "50% 50%" }}
        >
          {SERVICES.map((s, i) => {
            const angle = (360 / n) * i;
            const Icon = s.icon;
            return (
              // Spoke: static rotation places the card at its angle on the ring.
              <div
                key={s.name}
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
                        {s.name}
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
