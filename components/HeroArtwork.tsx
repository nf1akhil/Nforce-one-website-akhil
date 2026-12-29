"use client";

/* eslint-disable @next/next/no-img-element */
import { motion } from "framer-motion";
import { useReducedMotion } from "./reducedMotion";

// Entry easings: a fast decelerating rush in, then a slow settle to a full stop.
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/**
 * Edge-to-edge monochrome hands. The single source image is drawn twice and
 * clipped at the centre: the robotic (left) half enters from the left, the human
 * (right) half from the right, so the fingertips converge at the centre.
 * The cutout's ground is transparent, so it needs no blend mode: blends stop at
 * the stacking contexts that transforms and opacity create.
 */
export default function HeroArtwork() {
  const reduce = useReducedMotion();
  const base =
    "pointer-events-none absolute left-[-50%] top-[44%] w-[200%] max-w-none select-none will-change-transform sm:left-[-10%] sm:top-[51%] sm:w-[120%] lg:left-[-1%] lg:top-[58%] lg:w-[102%]";

  // Two-phase convergence: the hands rush into frame fast (~1s), then keep
  // drifting slowly closer for several more seconds after the copy is already up,
  // easing to a full stop.
  const approach = (dir: -1 | 1) => {
    const far = `${dir * 13}rem`;
    const near = `${dir * 3.6}rem`;
    if (reduce) {
      return {
        initial: { x: 0, y: "-50%" },
        animate: { x: 0, y: "-50%" },
        transition: { duration: 0 },
      };
    }
    return {
      initial: { x: far, y: "-50%", opacity: 0 },
      animate: { x: [far, near, "0rem"], y: "-50%", opacity: 1 },
      transition: {
        x: {
          duration: 6,
          times: [0, 0.22, 1],
          ease: [easeOutCubic, easeInOutCubic],
          delay: 0.1,
        },
        opacity: { duration: 0.85, ease: "easeOut", delay: 0.1 },
        y: { duration: 0 },
      },
    };
  };

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Robotic hand lives in the shared travel layer (SharedHand) so it can
          ride from the hero down into the next section as the user scrolls. */}
      {/* Human hand — right half */}
      <motion.img
        src="/images/hands-cutout.webp"
        alt=""
        draggable={false}
        className={base}
        style={{ clipPath: "inset(0 0 0 50%)" }}
        {...approach(1)}
      />

      {/* Accessible description of the decorative artwork */}
      <span className="sr-only">
        A photorealistic robotic hand and a human hand reaching toward each other,
        their fingertips almost touching at the centre.
      </span>

      {/* Fade the base of the artwork into clean paper for the strips below */}
      <div className="absolute inset-x-0 bottom-0 h-[14%] bg-gradient-to-t from-paper via-paper/70 to-transparent sm:h-[16%] lg:h-[18%]" />
      {/* Soft lift at the top so the headline + description sit on clean paper */}
      <div className="absolute inset-x-0 top-0 h-[24%] bg-gradient-to-b from-paper via-paper/70 to-transparent" />
    </div>
  );
}
