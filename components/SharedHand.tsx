"use client";

/* eslint-disable @next/next/no-img-element */
import {
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";

// Same entry easings as the hero: a fast decelerating rush in, then a slow settle.
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/**
 * The single robotic hand, shared across sections. It sits in a sticky layer
 * that spans the hero + Capabilities, so it stays in the viewport while the
 * hero scrolls away — the one hand appears to ride down from the hero into the
 * section below. Rendered once, behind all content.
 *
 * As the About section pins (driven by the page-level scroll progress passed
 * in), the robotic hand slides OUT to the left and fades — handing the frame to
 * the human hand that reaches in from the right in AboutHero, instead of simply
 * sitting idle while the About content covers it.
 *
 * The sticky box is pulled back up by a negative margin equal to its height, so
 * it overlays the content that follows instead of occupying vertical space.
 */

type SharedHandProps = {
  /** Page-level About scroll progress: 0 before About pins → 1 at the end of the hold. */
  progress: MotionValue<number>;
};

export default function SharedHand({ progress }: SharedHandProps) {
  const reduce = useReducedMotion();

  const base =
    "pointer-events-none absolute left-[-50%] top-[44%] w-[200%] max-w-none select-none mix-blend-darken will-change-transform sm:left-[-10%] sm:top-[51%] sm:w-[120%] lg:left-[-1%] lg:top-[58%] lg:w-[102%]";

  // Robotic hand rushes in from the left and settles — the hero's convergence
  // entrance, now owned by the shared hand.
  const approach = () => {
    const far = "-13rem";
    const near = "-3.6rem";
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

  // Scroll-linked exit: as About pins, the robot slides OUT to the left AND
  // fades gradually the whole way, so it slowly dissolves as it travels off the
  // left edge — fully gone before the teaser settles (opacity 0 guarantees the
  // entire hand disappears, independent of the slide distance). Tuned to the
  // entrance phase of the longer About pin, so the robot leaves as the human
  // hand and teaser fade in, well before the zoom begins.
  const exitX = useTransform(progress, [0, 0.2], ["0%", "-100%"]);
  const exitOpacity = useTransform(progress, [0.03, 0.18], [1, 0]);

  return (
    <div
      className="pointer-events-none sticky top-0 z-[1] -mb-[calc(100svh-5rem)] h-[calc(100svh-5rem)] overflow-hidden"
      aria-hidden="true"
    >
      {/* Exit wrapper drives the leftward slide-out, independent of the inner
          image's one-time load entrance so the two transforms compose cleanly. */}
      <motion.div
        className="absolute inset-0"
        style={reduce ? undefined : { x: exitX, opacity: exitOpacity }}
      >
        <motion.img
          src="/images/hands-visual.png"
          alt=""
          draggable={false}
          className={base}
          style={{ clipPath: "inset(0 50% 0 0)", filter: "saturate(0)" }}
          {...approach()}
        />
      </motion.div>

      {/* Base + top paper fades, matching the hero treatment. The white image
          ground is already dropped to paper by mix-blend-darken, so no fill is
          needed at the centre clip line / fingertips. */}
      <div className="absolute inset-x-0 bottom-0 h-[14%] bg-gradient-to-t from-paper via-paper/70 to-transparent sm:h-[16%] lg:h-[18%]" />
      <div className="absolute inset-x-0 top-0 h-[24%] bg-gradient-to-b from-paper via-paper/70 to-transparent" />

      <span className="sr-only">
        A photorealistic robotic hand reaching to the right.
      </span>
    </div>
  );
}
