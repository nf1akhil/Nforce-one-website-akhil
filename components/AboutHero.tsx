"use client";

/* eslint-disable @next/next/no-img-element */
import {
  motion,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import type { RefObject } from "react";
import Image from "next/image";

/**
 * Shared "how we work" imagery — the three scenes the teaser points at and the
 * zoom opens into. Real photos; swap the files under /public/images/team.
 */
export const CULTURE = [
  { src: "/images/team/team-collaboration.jpg", caption: "Engineers collaborating" },
  { src: "/images/team/team-support-desk.jpg", caption: "Support & operations desk" },
  { src: "/images/team/team-workstations.jpg", caption: "Engineering workstations" },
] as const;

/** The 4th image: the office photo revealed as the scene hands off to Our Evolution. */
const OFFICE = {
  src: "/images/team/nforceone-team-office.jpg",
  caption: "NForce One — at the office",
} as const;

/** Proof points shown with the teaser, directly under the three scenes. */
const STATS = [
  { value: "20+", label: "Years of engineering experience" },
  { value: "US + India", label: "Delivery across Plano & Hyderabad" },
  { value: "Telecom", label: "Deep OSS/BSS & network domain depth" },
  { value: "Build + Test", label: "Engineering and Quality under one team" },
] as const;

/**
 * About → How we work — one continuous pinned scene.
 *
 * Driven by a single scroll progress owned by the page and shared with
 * SharedHand, so the robot's exit and this entrance stay in lockstep. Phases
 * over one pin:
 *   1. entrance  — robot slides out left (SharedHand) while the paper, the
 *      human hand, the "How we work" teaser and three small thumbnails fade in.
 *   2. teaser    — the human hand points at the three thumbnails; it holds.
 *   3. zoom      — the SAME three images scale up in place into full cards.
 *   4. hand-off  — the three cards slide off to the left while the office photo
 *      (the 4th image) slides in from the right and scales up to a large reveal,
 *      leading the eye into the Our Evolution section below.
 * Reduced motion renders the settled three-card grid, unbound.
 */

const HAND_BASE =
  "pointer-events-none absolute left-[-50%] top-[47%] w-[200%] max-w-none select-none mix-blend-darken will-change-transform sm:left-[-8%] sm:top-[52%] sm:w-[118%] lg:left-[0%] lg:top-[55%] lg:w-[104%]";

type AboutHeroProps = {
  sectionRef: RefObject<HTMLElement>;
  progress: MotionValue<number>;
};

export default function AboutHero({ sectionRef, progress }: AboutHeroProps) {
  const reduce = useReducedMotion();

  // 1. Entrance — the layer fades in while the robot exits (SharedHand).
  const layerIn = useTransform(progress, [0, 0.16], [0, 1]);
  const copyY = useTransform(progress, [0, 0.18], [44, 0]);

  // Teaser text: fades in with the entrance, out as the zoom starts.
  const teaserOpacity = useTransform(progress, [0, 0.16, 0.34, 0.46], [0, 1, 1, 0]);

  // Human hand: reaches in from the right, holds while pointing, slides back out
  // and fades as the zoom takes over.
  const handX = useTransform(
    progress,
    [0, 0.2, 0.36, 0.52],
    ["52%", "0%", "0%", "46%"],
  );
  const handOpacity = useTransform(progress, [0, 0.1, 0.38, 0.5], [0, 1, 1, 0]);

  // Left paper scrim keeps the hand from ghosting under the teaser text; it
  // retires once the cards claim the full width.
  const scrimOpacity = useTransform(progress, [0, 0.16, 0.36, 0.46], [0, 1, 1, 0]);

  // 3. Zoom — the three-image group scales up in place into the full-width grid.
  // 4. Hand-off — then it slides off to the left (and eases down in scale) while
  //    the office photo takes the frame.
  const gScale = useTransform(progress, [0.36, 0.6, 0.82], [0.47, 1, 0.92]);
  const gX = useTransform(progress, [0.36, 0.6, 0.82], ["-25%", "0%", "-125%"]);
  const gY = useTransform(progress, [0.36, 0.6], ["-7%", "0%"]);
  const caption = useTransform(progress, [0.56, 0.64], [0, 1]);

  // Office photo (4th image): slides in from the right at the SAME size as one of
  // the three cards (scale 0.55), holds briefly so it reads as a matching 4th
  // image, then zooms up to the full reveal — the same grow the three just did,
  // carrying the motion from How we work into Our Evolution.
  const officeOpacity = useTransform(progress, [0.62, 0.7], [0, 1]);
  const officeX = useTransform(progress, [0.66, 0.82], ["120%", "0%"]);
  const officeScale = useTransform(progress, [0.66, 0.84, 1], [0.55, 0.55, 1]);
  const officeCaption = useTransform(progress, [0.92, 1], [0, 1]);

  // Color grade — the images are black & white while small and gain full color
  // as they grow: the three cards across their zoom, the office as it scales up.
  const cultureGray = useTransform(progress, [0.44, 0.6], [1, 0]);
  const cultureFilter = useTransform(cultureGray, (v) => `grayscale(${v})`);
  const officeGray = useTransform(progress, [0.86, 1], [1, 0]);
  const officeFilter = useTransform(officeGray, (v) => `grayscale(${v})`);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-[20] -mt-[60svh] h-[300svh] w-full"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Paper backdrop + human hand + scrims */}
        <motion.div
          className="absolute inset-0 z-0"
          style={{ opacity: reduce ? 1 : layerIn }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-paper" />

          <motion.img
            src="/images/hands-visual.png"
            alt=""
            draggable={false}
            className={HAND_BASE}
            style={{
              clipPath: "inset(0 0 0 50%)",
              filter: "saturate(0)",
              y: "-50%",
              x: reduce ? "0%" : handX,
              opacity: reduce ? 1 : handOpacity,
            }}
          />

          <motion.div
            className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-paper from-[66%] to-transparent sm:w-[82%] lg:w-[62%]"
            style={{ opacity: reduce ? 0 : scrimOpacity }}
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[14%] bg-gradient-to-b from-paper to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[12%] bg-gradient-to-t from-paper to-transparent" />
        </motion.div>

        {/* "How we work" teaser — the hand points at the thumbnails below it */}
        <motion.div
          style={reduce ? { display: "none" } : { opacity: teaserOpacity, y: copyY }}
          className="pointer-events-none absolute inset-x-0 top-[15%] z-20 mx-auto w-full max-w-shell px-5 lg:px-10"
        >
          <div className="max-w-[46rem]">
            <h2 className="text-[clamp(2.1rem,4.2vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
              How we work
            </h2>
            <p className="mt-4 text-[clamp(1.1rem,1.5vw,1.45rem)] font-semibold leading-[1.3] tracking-[-0.01em] text-ink/80">
              From a Quality Engineering foundation to
              <br />
              <span className="text-accent">AI and Digital Engineering</span>.
            </p>
          </div>
        </motion.div>

        {/* Proof points — directly under the three scenes, fading with the teaser */}
        <motion.div
          style={reduce ? { display: "none" } : { opacity: teaserOpacity, y: copyY }}
          className="pointer-events-none absolute inset-x-0 top-[62%] z-20 mx-auto w-full max-w-shell px-5 lg:px-10"
        >
          <dl className="grid max-w-[42rem] grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 sm:gap-x-5">
            {STATS.map((s) => (
              <div key={s.value} className="border-t border-ink/15 pt-3.5">
                <dt className="whitespace-nowrap text-[clamp(1.15rem,1.55vw,1.55rem)] font-extrabold leading-none tracking-[-0.03em] text-ink">
                  {s.value}
                </dt>
                <dd className="mt-2 text-[12px] font-medium leading-[1.4] text-ink/55">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* The three scenes — thumbnails that zoom in place, then slide off left */}
        <div className="absolute inset-0 z-10 flex items-center">
          <motion.div
            style={
              reduce
                ? undefined
                : { scale: gScale, x: gX, y: gY, opacity: layerIn }
            }
            className="mx-auto w-full max-w-shell px-5 lg:px-10"
          >
            <div className="grid grid-cols-3 gap-4 sm:gap-5">
              {CULTURE.map((c) => (
                <motion.figure
                  key={c.src}
                  style={reduce ? undefined : { filter: cultureFilter }}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-ink/10 shadow-[0_18px_40px_-28px_rgba(8,8,8,0.6)]"
                >
                  <Image
                    src={c.src}
                    alt={`NForce One — ${c.caption}`}
                    fill
                    sizes="(max-width: 640px) 90vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent" />
                  <motion.figcaption
                    style={reduce ? undefined : { opacity: caption }}
                    className="absolute bottom-0 left-0 p-4 text-[11.5px] font-bold uppercase tracking-[0.14em] text-paper lg:p-5 lg:text-[12.5px]"
                  >
                    {c.caption}
                  </motion.figcaption>
                </motion.figure>
              ))}
            </div>
          </motion.div>
        </div>

        {/* The 4th image — the office photo slides in from the right and reveals
            large, handing off to Our Evolution. Motion-only (reduced motion keeps
            the settled three-card grid above). */}
        {!reduce && (
          <div className="absolute inset-0 z-[11] flex items-center justify-center">
            <motion.figure
              style={{
                x: officeX,
                scale: officeScale,
                opacity: officeOpacity,
                filter: officeFilter,
              }}
              className="group relative aspect-[4/3] w-[clamp(320px,56vw,880px)] overflow-hidden rounded-2xl border border-ink/10 shadow-[0_30px_70px_-40px_rgba(8,8,8,0.7)]"
            >
              <Image
                src={OFFICE.src}
                alt={`NForce One — ${OFFICE.caption}`}
                fill
                sizes="56vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
              <motion.figcaption
                style={{ opacity: officeCaption }}
                className="absolute bottom-0 left-0 p-5 text-[12px] font-bold uppercase tracking-[0.14em] text-paper lg:p-6 lg:text-[13px]"
              >
                {OFFICE.caption}
              </motion.figcaption>
            </motion.figure>
          </div>
        )}

        <span className="sr-only">
          How we work at NForce One — from a Quality Engineering foundation to AI
          and Digital Engineering. As the robotic hand slides away, a human hand
          reaches in and points to three scenes of the team at work — engineers
          collaborating, the support and operations desk, and engineering
          workstations — which open to full size and then slide aside to reveal
          the NForce One office, leading into how the company evolved.
        </span>
      </div>
    </section>
  );
}
