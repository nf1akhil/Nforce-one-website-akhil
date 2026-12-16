"use client";

import Reveal from "./Reveal";
import { AccentMark } from "./icons";

type Strength = {
  title: string;
  detail: string;
};

/** Actual differentiators from the brief — strengths we can prove, shown as a
 *  big red index, a bold title, and a line of supporting copy. */
const STRENGTHS: Strength[] = [
  {
    title: "Quality Engineering is in our DNA.",
    detail:
      "Two decades of QE experience, built into everything we design, build and ship.",
  },
  {
    title: "We build AI and test AI.",
    detail:
      "We ship AI products and assure them: model, RAG and agent behavior included.",
  },
  {
    title: "Deep telecom domain experience.",
    detail:
      "OSS/BSS, network operations and customer experience at carrier scale.",
  },
  {
    title: "We develop our own products and accelerators.",
    detail:
      "QForce AI, NForce Arena and more, engineered in-house, not just integrated.",
  },
  {
    title: "US client leadership with India delivery scale.",
    detail: "Plano-led accountability paired with Hyderabad engineering depth.",
  },
];

function StrengthItem({ index, strength }: { index: number; strength: Strength }) {
  return (
    <li>
      <Reveal delay={0.06 * index}>
        <div className="flex items-start gap-3 sm:gap-4">
          {/* Big red index with a soft drop shadow. */}
          <span
            aria-hidden="true"
            className="shrink-0 select-none text-[clamp(2.75rem,3.4vw,3.75rem)] font-extrabold leading-[0.85] tracking-[-0.04em] text-accent [text-shadow:3px_5px_10px_rgba(8,8,8,0.22)]"
          >
            {index + 1}
          </span>
          <div className="min-w-0 pt-0.5">
            <h3 className="text-[clamp(1.05rem,1.25vw,1.3rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-ink">
              {strength.title}
            </h3>
            <p className="mt-3 text-[clamp(0.85rem,0.95vw,0.95rem)] font-medium leading-[1.5] text-ink/55">
              {strength.detail}
            </p>
          </div>
        </div>
      </Reveal>
    </li>
  );
}

export default function WhyNForceOne() {
  return (
    <section
      id="why-nforce-one"
      aria-labelledby="why-heading"
      className="relative z-10 w-full border-t border-ink/10 bg-paper py-[clamp(5rem,13vh,9rem)]"
    >
      <div className="mx-auto max-w-shell px-5 lg:px-10">
        {/* Section marker — house hairline-label device */}
        <Reveal>
          <div className="flex items-center gap-4">
            <AccentMark className="h-3 w-3 shrink-0 text-accent" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/50">
              Why NForce One
            </span>
            <span className="h-px flex-1 bg-ink/10" aria-hidden="true" />
          </div>
        </Reveal>

        <div className="mt-12 max-w-[46rem]">
          <Reveal>
            <h2
              id="why-heading"
              className="text-[clamp(1.9rem,3.6vw,3.2rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              Strengths we can <span className="text-accent">prove</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-[54ch] text-[clamp(1rem,1.2vw,1.18rem)] font-medium leading-[1.6] text-ink/70">
              Not generic statements: the actual reasons enterprises bring us
              in, and keep us on.
            </p>
          </Reveal>
        </div>

        {/* Strengths — big red index, bold title, supporting copy below. All
            five sit on a single row on wide screens, wrapping below. */}
        <ol className="mt-16 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-5">
          {STRENGTHS.map((s, i) => (
            <StrengthItem key={s.title} index={i} strength={s} />
          ))}
        </ol>
      </div>
    </section>
  );
}
