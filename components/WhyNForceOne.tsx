"use client";

import {
  ShieldCheck,
  Bot,
  RadioTower,
  Boxes,
  Globe2,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import { AccentMark } from "./icons";

type Differentiator = {
  title: string;
  detail: string;
  icon: LucideIcon;
};

/** Actual differentiators from the brief — strengths we can prove, not generic claims. */
const DIFFERENTIATORS: Differentiator[] = [
  {
    title: "Quality Engineering is in our DNA.",
    detail:
      "Two decades of QE experience, built into everything we design, build and ship.",
    icon: ShieldCheck,
  },
  {
    title: "We build AI and test AI.",
    detail:
      "We ship AI products and assure them: model, RAG and agent behavior included.",
    icon: Bot,
  },
  {
    title: "Deep telecom domain experience.",
    detail:
      "OSS/BSS, network operations and customer experience at carrier scale.",
    icon: RadioTower,
  },
  {
    title: "We develop our own products and accelerators.",
    detail:
      "QForce AI, NForce Arena and more, engineered in-house, not just integrated.",
    icon: Boxes,
  },
  {
    title: "US client leadership with India delivery scale.",
    detail:
      "Plano-led accountability paired with Hyderabad engineering depth.",
    icon: Globe2,
  },
];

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

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.45fr_1fr] lg:items-start lg:gap-16">
          {/* Differentiator list */}
          <ul className="flex flex-col">
            {DIFFERENTIATORS.map((d, i) => {
              const Icon = d.icon;
              return (
                <Reveal key={d.title} delay={0.06 * i}>
                  <li className="flex items-start gap-5 border-t border-ink/10 py-6 first:border-t-0 first:pt-0">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ink/10 bg-ink/[0.035]">
                      <Icon className="h-5 w-5 text-ink/70" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[clamp(1.1rem,1.5vw,1.35rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-ink">
                        {d.title}
                      </h3>
                      <p className="mt-1.5 text-[clamp(0.95rem,1.05vw,1.05rem)] font-medium leading-[1.55] text-ink/65">
                        {d.detail}
                      </p>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ul>

          {/* Real-examples visual — honest pending slot (brief: show actual pictures) */}
          <Reveal delay={0.1} className="lg:sticky lg:top-28">
            <div className="flex aspect-[4/5] flex-col items-center justify-center gap-3 rounded-2xl border border-ink/10 bg-ink/[0.035] p-6 text-center">
              <AccentMark className="h-5 w-5 text-ink/25" />
              <div className="text-[12px] font-bold uppercase tracking-[0.16em] text-ink/55">
                Real examples
              </div>
              <div className="max-w-[26ch] text-[11px] font-medium uppercase leading-[1.5] tracking-[0.14em] text-ink/35">
                Approved team &amp; project photos to be added
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
