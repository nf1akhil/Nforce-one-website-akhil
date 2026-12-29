"use client";

import type { CSSProperties } from "react";
import { useReducedMotion } from "./reducedMotion";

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

const SPROCKETS = Array.from({ length: 96 });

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
    <div aria-hidden="true" className="flex items-center gap-[18px] overflow-hidden px-4 py-2.5">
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
    <section className="relative w-full overflow-hidden border-t border-ink/10 bg-ink py-[clamp(1.5rem,4vh,2.75rem)]">
      {/* Full-bleed film reel: runs the entire width, left edge to right edge. */}
      <div className="relative flex flex-col">
        <Sprockets />

        <div
          className={`relative h-[clamp(320px,46vh,560px)] ${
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
            style={{ "--marquee-duration": "60s" } as CSSProperties}
          >
            {frames.map((frame, i) => (
              <Cell key={`${frame.src}-${i}`} frame={frame} />
            ))}
          </div>
        </div>

        <Sprockets />
      </div>

      {/* Centered text over the reel. The radial fade dims the reel directly
          behind and beside the text, while it keeps scrolling in full view out
          to the far left and right edges. */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 44% 82% at 50% 50%, rgba(8,8,8,0.82) 0%, rgba(8,8,8,0.6) 32%, rgba(8,8,8,0.34) 52%, rgba(8,8,8,0.12) 68%, transparent 80%)",
          }}
        />
        <div className="relative px-6 text-center">
          <h2 className="mx-auto max-w-[16ch] text-[clamp(1.9rem,4.4vw,3.5rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-paper">
            Life at <span className="text-paper">NForce One</span>.
          </h2>
          <p className="mx-auto mt-5 max-w-[46ch] text-[clamp(1.05rem,1.4vw,1.3rem)] font-medium leading-[1.55] text-paper">
            The people, festivals and wins behind the work.
          </p>
        </div>
      </div>

      {/* Soft edge fades so the endless reel dissolves into the section edges. */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 bg-gradient-to-r from-ink to-transparent sm:w-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 bg-gradient-to-l from-ink to-transparent sm:w-20" />
    </section>
  );
}
