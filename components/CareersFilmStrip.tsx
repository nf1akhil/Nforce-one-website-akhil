"use client";

import type { CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";

/* Film-strip of team, festival and celebration photos. Uses the real team
   photos in /public/images/team; add more entries here as new photos land and
   the marquee keeps looping them seamlessly. */
type Frame = { src: string; alt: string };
const FRAMES: Frame[] = [
  { src: "/images/team/nforceone-team-group.png", alt: "The NForce One team together" },
  { src: "/images/team/nforceone-team-celebration.png", alt: "The NForce One team celebrating together" },
  { src: "/images/team/nforceone-team-office.jpg", alt: "The NForce One team at the office" },
  { src: "/images/team/team-collaboration.jpg", alt: "Engineers collaborating" },
  { src: "/images/team/team-support-desk.jpg", alt: "The team at the support desk" },
  { src: "/images/team/team-workstations.jpg", alt: "The team at their workstations" },
];

// One loop copy, padded past the strip width so the seamless -50% loop never gaps.
const LOOP: Frame[] = [...FRAMES, ...FRAMES];

const SPROCKETS = Array.from({ length: 64 });

function Cell({ frame }: { frame: Frame }) {
  return (
    <figure className="relative aspect-[4/3] h-full shrink-0 overflow-hidden rounded-md border border-paper/10 bg-ink">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={frame.src}
        alt={frame.alt}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    </figure>
  );
}

function Sprockets() {
  return (
    <div aria-hidden="true" className="flex items-center gap-[18px] overflow-hidden px-4 py-2">
      {SPROCKETS.map((_, i) => (
        <span key={i} className="h-2.5 w-3.5 shrink-0 rounded-[2px] bg-paper/20" />
      ))}
    </div>
  );
}

export default function CareersFilmStrip() {
  const reduce = useReducedMotion();
  // Marquee track = two identical copies of LOOP so translateX(-50%) loops cleanly.
  const frames = reduce ? FRAMES : [...LOOP, ...LOOP];

  return (
    <section className="relative w-full overflow-hidden border-t border-ink/10 bg-paper py-[clamp(3rem,8vh,5rem)]">
      <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
        <div className="flex flex-col gap-9 lg:flex-row lg:items-stretch lg:gap-12">
          {/* Left: the text */}
          <div className="lg:w-[38%] lg:shrink-0">
            <h2 className="max-w-[18ch] text-[clamp(2.2rem,5.2vw,4.3rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink">
              Life at <span className="text-accent">NForce One</span>.
            </h2>
            <p className="mt-4 max-w-[42ch] text-[clamp(1.05rem,1.3vw,1.2rem)] font-medium leading-[1.55] text-ink/60">
              The people, festivals and wins behind the work.
            </p>
          </div>

          {/* Right: film strip beside the text — the column takes its height from
              the text block (inner content is absolutely positioned so the images
              don't drive the height), bleeds off the right edge, fades on the left. */}
          <div className="relative mr-[calc(50%_-_50vw)] min-h-[240px] min-w-0 flex-1 overflow-hidden lg:min-h-0">
            <div className="absolute inset-0 flex flex-col bg-ink">
              <Sprockets />

              <div
                className={`relative min-h-0 flex-1 px-4 ${
                  reduce ? "overflow-x-auto" : "group overflow-hidden"
                }`}
                data-lenis-prevent={reduce ? "" : undefined}
              >
                <div
                  className={`flex h-full w-max gap-3 ${
                    reduce
                      ? ""
                      : "animate-marquee-x will-change-transform group-hover:[animation-play-state:paused]"
                  }`}
                  style={{ "--marquee-duration": "55s" } as CSSProperties}
                >
                  {frames.map((frame, i) => (
                    <Cell key={`${frame.src}-${i}`} frame={frame} />
                  ))}
                </div>
              </div>

              <Sprockets />
            </div>

            {/* Left fade into the page */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-paper to-transparent sm:w-24" />
          </div>
        </div>
      </div>
    </section>
  );
}
