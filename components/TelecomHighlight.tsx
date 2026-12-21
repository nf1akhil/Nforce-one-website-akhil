"use client";

import Link from "next/link";
import {
  ArrowRight,
  Network,
  ShieldCheck,
  Bot,
  Radio,
  LineChart,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import { AccentMark } from "./icons";

type FocusArea = { title: string; icon: LucideIcon };

/** The five major telecom areas from the brief (section 5). */
const FOCUS_AREAS: FocusArea[] = [
  { title: "OSS/BSS Transformation", icon: Network },
  { title: "QE & Testing", icon: ShieldCheck },
  { title: "AI & Customer Experience", icon: Bot },
  { title: "Network & Field Operations", icon: Radio },
  { title: "Telecom Data & Analytics", icon: LineChart },
];

export default function TelecomHighlight() {
  return (
    <section
      id="telecom"
      aria-labelledby="telecom-heading"
      className="relative z-10 w-full border-t border-ink/10 bg-paper py-[clamp(5rem,13vh,9rem)]"
    >
      <div className="mx-auto max-w-shell px-5 lg:px-10">
        {/* Section marker — consistent with sibling sections */}
        <Reveal>
          <div className="flex items-center gap-4">
            <AccentMark className="h-3 w-3 shrink-0 text-accent" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
              Telecom · our key differentiator
            </span>
            <span className="h-px flex-1 bg-ink/10" aria-hidden="true" />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
          <div className="max-w-[48rem]">
            <Reveal>
              <h2
                id="telecom-heading"
                className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink"
              >
                Engineering the systems{" "}
                <span className="text-accent">telecom companies</span> depend on.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-[58ch] text-[clamp(1rem,1.2vw,1.18rem)] font-medium leading-[1.6] text-ink/70">
                Deep telecom domain experience across OSS/BSS, customer
                experience, network operations and enterprise systems. We combine
                AI, Digital Engineering and Quality Engineering to help telecom
                companies modernize, integrate and improve mission-critical
                technology.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col lg:items-end">
            <Link
              href="/telecom"
              className="group inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-accent bg-transparent px-7 py-4 text-[15px] font-bold text-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-paper"
            >
              Explore Telecom
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2.2}
              />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-ink/20 px-7 py-4 text-[15px] font-bold text-ink transition-colors duration-200 hover:border-ink/50 hover:bg-ink/[0.04]"
            >
              Request a Telecom QA Assessment
            </Link>
          </Reveal>
        </div>

        {/* Five focus areas — one unified hairline-divided strip (gap-px over an
            ink tint renders the dividers), lighter and distinct from the carded
            sections that follow. */}
        <Reveal delay={0.1}>
          <ul className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/12 bg-ink/10 sm:grid-cols-3 lg:grid-cols-5">
            {FOCUS_AREAS.map((area, i) => {
              const Icon = area.icon;
              const isLast = i === FOCUS_AREAS.length - 1;
              return (
                <li
                  key={area.title}
                  className={`flex h-full flex-col gap-4 bg-paper p-6 transition-colors duration-200 hover:bg-white ${
                    isLast ? "col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <Icon className="h-6 w-6 text-accent" strokeWidth={1.9} aria-hidden="true" />
                  <span className="text-[14px] font-bold leading-[1.25] tracking-[-0.01em] text-ink">
                    {area.title}
                  </span>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
