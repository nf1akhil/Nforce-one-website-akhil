"use client";

/* eslint-disable @next/next/no-img-element */
import {
  motion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useReducedMotion } from "./reducedMotion";
import type { ReactNode, RefObject } from "react";
import Image from "next/image";
import { AccentMark } from "./icons";
import TechOrbit from "./TechOrbit";
import { TechStatement } from "./TechStackBand";
import { useIsMobile } from "./useIsMobile";

/**
 * Shared "how we work" imagery — the three scenes the teaser points at and the
 * zoom opens into. Real photos; swap the files under /public/images/team.
 */
export const CULTURE = [
  { src: "/images/team/team-collaboration.jpg", caption: "Engineers collaborating" },
  { src: "/images/team/team-support-desk.jpg", caption: "Support & operations desk" },
  { src: "/images/team/team-workstations.jpg", caption: "Engineering workstations" },
] as const;

/** The 4th image: the office photo revealed in the same row, then handed off. */
const OFFICE = {
  src: "/images/team/nforceone-team-office.jpg",
  caption: "NForce One at the office",
} as const;

/** All four scenes as one filmstrip: three culture scenes + the office. */
const SCENES = [...CULTURE, OFFICE] as const;

/** Proof points shown with the teaser, directly under the three scenes. */
const STATS = [
  { value: "20+", label: "Years of engineering experience" },
  { value: "US + India", label: "Delivery across Plano & Hyderabad" },
  { value: "Telecom", label: "Deep OSS/BSS & network domain depth" },
  { value: "Build + Test", label: "Engineering and Quality under one team" },
] as const;

/** Our Evolution copy — the content the office photo hands off into (Frame 7). */
const EVOLUTION = {
  label: "Our evolution",
  heading: ["Built on quality. ", "Grown into AI."] as const,
  body: "We started where reliability is non-negotiable, quality and testing at enterprise scale, and grew into the AI and digital engineering work that depends on exactly that discipline.",
} as const;

/**
 * About → How we work — one continuous pinned scene.
 *
 * Driven by a single scroll progress owned by the page and shared with
 * SharedHand, so the robot's exit and this entrance stay in lockstep. Phases
 * over one pin:
 *   1. entrance  — robot slides out left (SharedHand) while the paper, the
 *      human hand, the "How we work" teaser and three small thumbnails fade in.
 *   2. teaser    — the human hand points at the three thumbnails; it holds.
 *   3. zoom      — the SAME three images scale up in place into full cards (the
 *      office is the hidden 4th card of a filmstrip, just off the right edge).
 *   3b. name     — once the three cards are full size and still, their captions
 *      fade in, then the row HOLDS so all three names read clearly before
 *      anything moves on.
 *   4. reveal    — only after that hold does the 4-card strip slide left by one
 *      card-step, so the office appears as an equal 4th image (1·2·3 → 2·3·4).
 *   5. hand-off  — the strip slides on until the office lands at the far left,
 *      the three culture cards fade, and the Our Evolution copy slides in on the
 *      right — the scene resolves into the next section.
 * Reduced motion renders the settled composition as a static, unbound section.
 */

const HAND_BASE =
  "pointer-events-none absolute left-[-50%] top-[47%] w-[200%] max-w-none select-none will-change-transform sm:left-[-8%] sm:top-[52%] sm:w-[118%] lg:left-[0%] lg:top-[55%] lg:w-[104%]";

const CARD_SHELL =
  "group relative aspect-[4/3] overflow-hidden rounded-2xl border border-ink/10 shadow-[0_18px_40px_-28px_rgba(8,8,8,0.6)]";

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <AccentMark className="h-3 w-3 shrink-0 text-accent" />
      <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/50">
        {children}
      </span>
      <span className="h-px flex-1 bg-ink/10" aria-hidden="true" />
    </div>
  );
}

function EvolutionCopy() {
  return (
    <div className="max-w-[46ch]">
      <SectionLabel>{EVOLUTION.label}</SectionLabel>
      <h2 className="mt-5 text-[clamp(1.7rem,3.2vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink">
        {EVOLUTION.heading[0]}
        <span className="text-accent">{EVOLUTION.heading[1]}</span>
      </h2>
      <p className="mt-5 text-[clamp(1rem,1.2vw,1.18rem)] font-medium leading-[1.6] text-ink/70">
        {EVOLUTION.body}
      </p>
      {/* From xl only, beside the orbit. Smaller screens get TechStackBand. */}
      <div className="mt-8 hidden border-t border-ink/10 pt-7 xl:block">
        <TechStatement />
      </div>
    </div>
  );
}

type AboutHeroProps = {
  sectionRef: RefObject<HTMLElement>;
  progress: MotionValue<number>;
};

export default function AboutHero({ sectionRef, progress }: AboutHeroProps) {
  const reduce = useReducedMotion();
  // The pinned 320svh choreography is desktop-tuned (the filmstrip shrinks to
  // unreadable thumbnails and the Evolution copy is crushed to a sliver on a
  // phone). Below `lg`, render the clean static composition instead — the same
  // one reduced-motion users get.
  const isMobile = useIsMobile();
  const useStatic = reduce || isMobile;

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

  // 3. Zoom — the filmstrip scales up in place and settles at full size, showing
  //    cards 1·2·3 (the office sits just off the right edge, clipped).
  const gScale = useTransform(progress, [0.36, 0.52], [0.47, 1]);
  // While small (entrance + teaser) the thumbnail group sits to the LEFT, under
  // the heading; it eases to center as it zooms up to full width.
  const gX = useTransform(progress, [0.36, 0.52], ["-25%", "0%"]);
  const gY = useTransform(progress, [0.36, 0.52], ["-7%", "0%"]);

  // 4. Reveal → 5. Hand-off — slide the single strip left, but only AFTER the
  //    three cards have settled at full size and their names have read (see the
  //    hold below). Each card occupies 32% of the window with a 2% gap, so one
  //    card-step is 34%: -34% reveals cards 2·3·4 (the office as an equal 4th
  //    image); -102% carries the office all the way to the left gutter while the
  //    other three slide off-screen to the left.
  const stripX = useTransform(progress, [0.68, 0.80, 1], ["0%", "-34%", "-102%"]);

  // 3b. Name + hold — once the row is full size and still, the captions fade in
  //     (0.54→0.61); the strip then holds (nothing moves) until 0.68 so all three
  //     names are clearly visible before the slide to the 4th image begins.
  const caption = useTransform(progress, [0.54, 0.61], [0, 1]);

  // The office card itself grows into a larger image during the hand-off — the
  // exact same element, no crossfade. Left-center origin keeps its left edge and
  // vertical center anchored as it enlarges. 1.3125 = 42% target / 32% card width.
  const officeScale = useTransform(progress, [0.80, 1], [1, 1.3125]);

  // Color grade — images are black & white while small and gain full color as
  // the row settles at size (done by the time the names read).
  const cultureGray = useTransform(progress, [0.4, 0.54], [1, 0]);
  const cultureFilter = useTransform(cultureGray, (v) => `grayscale(${v})`);

  // Our Evolution copy (Frame 7) — slides in from the right once the office lands.
  const contentOpacity = useTransform(progress, [0.9, 1], [0, 1]);
  const contentX = useTransform(progress, [0.9, 1], [48, 0]);

  // Reduced motion or small screens: a static, accessible version of the
  // settled composition.
  if (useStatic) {
    return (
      <section
        ref={sectionRef}
        id="about"
        className="relative z-[20] w-full bg-paper"
      >
        <div className="mx-auto max-w-shell px-5 py-[clamp(4rem,10vh,7rem)] lg:px-10">
          <div className="max-w-[46rem]">
            <h2 className="text-[clamp(2.1rem,4.2vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
              How we work
            </h2>
            <p className="mt-4 text-[clamp(1.1rem,1.5vw,1.45rem)] font-semibold leading-[1.3] tracking-[-0.01em] text-ink/80">
              From a Quality Engineering foundation to{" "}
              <span className="text-accent">AI and Digital Engineering</span>.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
            {CULTURE.map((c) => (
              <figure key={c.src} className={CARD_SHELL}>
                <Image
                  src={c.src}
                  alt={`NForce One: ${c.caption}`}
                  fill
                  sizes="(max-width: 640px) 90vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent" />
                <figcaption className="absolute bottom-0 left-0 p-4 text-[11.5px] font-bold uppercase tracking-[0.14em] text-paper lg:p-5 lg:text-[12.5px]">
                  {c.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,42%)_1fr] lg:items-center lg:gap-14">
            <figure className={CARD_SHELL}>
              <Image
                src={OFFICE.src}
                alt={OFFICE.caption}
                fill
                sizes="(max-width: 1024px) 90vw, 34vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
              <figcaption className="absolute bottom-0 left-0 p-4 text-[11.5px] font-bold uppercase tracking-[0.14em] text-paper lg:p-5 lg:text-[12.5px]">
                {OFFICE.caption}
              </figcaption>
            </figure>
            <div className="min-w-0 xl:flex xl:items-center xl:justify-between xl:gap-8">
              <EvolutionCopy />
              {/* Tech stack orbit — left half of the ring, beside the copy. */}
              <TechOrbit className="pointer-events-none hidden h-[clamp(420px,81vw-480px,640px)] xl:block" />
            </div>
          </div>

          <dl className="mt-14 grid max-w-[42rem] grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 sm:gap-x-5">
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
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-[20] -mt-[60svh] h-[320svh] w-full"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Paper backdrop + human hand + scrims */}
        <motion.div
          className="absolute inset-0 z-0"
          style={{ opacity: layerIn }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-paper" />

          <motion.img
            src="/images/hands-cutout.webp"
            alt=""
            draggable={false}
            className={HAND_BASE}
            style={{
              clipPath: "inset(0 0 0 50%)",
              y: "-50%",
              x: handX,
              opacity: handOpacity,
            }}
          />

          <motion.div
            className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-paper from-[66%] to-transparent sm:w-[82%] lg:w-[62%]"
            style={{ opacity: scrimOpacity }}
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[14%] bg-gradient-to-b from-paper to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[12%] bg-gradient-to-t from-paper to-transparent" />
        </motion.div>

        {/* "How we work" teaser — the hand points at the thumbnails below it */}
        <motion.div
          style={{ opacity: teaserOpacity, y: copyY }}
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
          style={{ opacity: teaserOpacity, y: copyY }}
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

        {/* The filmstrip — four equal cards in one row. It scales up in place,
            then slides left to reveal the office as the 4th image and finally to
            park the office at the far left. */}
        <div className="absolute inset-0 z-10 flex items-center">
          <motion.div
            style={{ scale: gScale, x: gX, y: gY, opacity: layerIn }}
            className="mx-auto w-full max-w-shell px-5 lg:px-10"
          >
            <div className="relative overflow-x-clip">
              <motion.div
                style={{ x: stripX, columnGap: "2%" }}
                className="flex flex-nowrap"
              >
                {SCENES.map((c, i) => (
                  <motion.figure
                    key={c.src}
                    style={{
                      flex: "0 0 calc((100% - 4%) / 3)",
                      filter: cultureFilter,
                      ...(i === 3
                        ? {
                            scale: officeScale,
                            transformOrigin: "left center",
                            zIndex: 10,
                          }
                        : null),
                    }}
                    className={`${CARD_SHELL} shrink-0`}
                  >
                    <Image
                      src={c.src}
                      alt={`NForce One: ${c.caption}`}
                      fill
                      sizes="33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent" />
                    <motion.figcaption
                      style={{ opacity: caption }}
                      className="absolute bottom-0 left-0 p-4 text-[11.5px] font-bold uppercase tracking-[0.14em] text-paper lg:p-5 lg:text-[12.5px]"
                    >
                      {c.caption}
                    </motion.figcaption>
                  </motion.figure>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Our Evolution copy — slides in on the right as the office lands left. */}
        <motion.div
          style={{ opacity: contentOpacity, x: contentX }}
          className="absolute inset-0 z-[22] flex items-center"
        >
          <div className="w-full px-5 lg:px-10">
            {/* Copy is pushed clear of the settled office photo on its left (≈40vw
                wide) and sits left of the orbit on the right. Offset is viewport-
                relative so it tracks the photo at every width — no overlap. */}
            <div className="ml-[46vw]">
              <EvolutionCopy />
            </div>
          </div>
          {/* Tech stack orbit — the left half of the ring, bleeding off the screen's
              right edge; logos travel the visible arc as the ring turns. It is a flex
              sibling of the copy; the vw cap leaves the copy room in narrow windows. */}
          <TechOrbit className="pointer-events-none top-6 hidden h-[clamp(540px,min(86vh,81vw-480px),920px)] xl:block" />
        </motion.div>

        <span className="sr-only">
          How we work at NForce One, from a Quality Engineering foundation to AI
          and Digital Engineering. As the robotic hand slides away, a human hand
          reaches in and points to three scenes of the team at work: engineers
          collaborating, the support and operations desk, and engineering
          workstations, which open to full size. The row then slides to reveal
          the NForce One office as a fourth image before it settles to the left
          beside how the company evolved: built on quality, grown into AI.
        </span>
      </div>
    </section>
  );
}
