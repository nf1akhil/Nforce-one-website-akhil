"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "./reducedMotion";
import HeroArtwork from "./HeroArtwork";
import HeroDecor from "./HeroDecor";
import ComplianceBadge from "./ComplianceBadge";
import { AccentMark } from "./icons";

const RIGHT_LABELS = [
  ["Quality", "Engineering"],
  ["Digital", "Engineering"],
  ["Technology", "Consulting"],
];

export default function Hero() {
  const reduce = useReducedMotion();
  const ease = [0.16, 1, 0.3, 1] as const;

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease, delay },
  });

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-5rem)] w-full flex-col overflow-hidden"
    >
      <HeroArtwork />
      <HeroDecor />

      {/* Left annotation */}
      <div className="absolute left-[3.5%] top-[64%] z-20 hidden items-start gap-2 xl:flex">
        <AccentMark className="mt-0.5 h-2.5 w-2.5 shrink-0 text-ink/45" />
        <span className="text-[11px] font-bold uppercase leading-[1.5] tracking-[0.16em] text-ink/55">
          AI &amp;
          <br />
          Intelligent
          <br />
          Automation
        </span>
      </div>

      {/* Right annotation group with connecting line + nodes */}
      <div className="absolute right-[3.5%] top-[19%] z-20 hidden xl:block">
        <div className="relative grid grid-cols-[14px_auto] items-center gap-x-3 gap-y-5">
          <span
            className="absolute left-[6px] top-3 bottom-3 w-px bg-ink/15"
            aria-hidden="true"
          />
          {RIGHT_LABELS.map((label) => (
            <div key={label.join(" ")} className="contents">
              <AccentMark className="relative z-10 h-3 w-3 text-ink/45" />
              <span className="text-[11px] font-bold uppercase leading-[1.35] tracking-[0.16em] text-ink/55">
                {label[0]}
                <br />
                {label[1]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Centered copy */}
      <div className="relative z-20 flex flex-1 flex-col items-center px-5 pt-[clamp(1.5rem,3.5vh,3.25rem)] text-center">
        {/* Eyebrow */}
        <motion.div
          {...fade(0)}
          className="flex items-center justify-center gap-3 sm:gap-4"
        >
          <span className="hidden h-px w-10 bg-ink/20 sm:block md:w-16" />
          <AccentMark className="h-2.5 w-2.5 text-ink/40" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500 sm:text-[12.5px] sm:tracking-[0.24em]">
            AI <span className="mx-0.5 text-ink/30">·</span> Quality Engineering{" "}
            <span className="mx-0.5 text-ink/30">·</span> Digital Transformation
          </span>
          <AccentMark className="h-2.5 w-2.5 text-ink/40" />
          <span className="hidden h-px w-10 bg-ink/20 sm:block md:w-16" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...fade(0.12)}
          className="mt-6 text-[clamp(1.95rem,5.4vw,4.55rem)] font-extrabold leading-[0.96] tracking-[-0.035em] text-ink"
        >
          One Engineering Team.
          <br />
          Technology-Agnostic <span className="text-accent">Delivery</span>.
        </motion.h1>

        {/* Compliance trust mark — centered under the headline. */}
        <motion.div {...fade(0.3)} className="mt-7">
          <ComplianceBadge />
        </motion.div>

        {/* Subhead — anchored below the hands near the base of the hero. */}
        <motion.p
          {...fade(0.42)}
          className="mt-auto max-w-[90vw] pb-[clamp(1.25rem,4vh,3rem)] pt-10 text-[clamp(0.85rem,1.15vw,1.05rem)] font-medium leading-[1.55] text-ink/70 lg:whitespace-nowrap"
        >
          Strategy, requirements, and development under one accountable team,
          cloud- and SaaS-agnostic and AI-automated to shorten time to
          production.
        </motion.p>

      </div>
    </section>
  );
}
