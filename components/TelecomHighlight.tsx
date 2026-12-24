"use client";

import Link from "next/link";
import {
  ArrowRight,
  Factory,
  HeartPulse,
  Landmark,
  Laptop,
  Plane,
  RadioTower,
  ShoppingBag,
  Umbrella,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import { AccentMark } from "./icons";

type Industry = { title: string; icon: LucideIcon };

/** Industries we serve. The services themselves live in InnovationServices. */
const INDUSTRIES: Industry[] = [
  { title: "Healthcare", icon: HeartPulse },
  { title: "Finance", icon: Landmark },
  { title: "Insurance", icon: Umbrella },
  { title: "Retail", icon: ShoppingBag },
  { title: "Manufacturing", icon: Factory },
  { title: "Aviation", icon: Plane },
  { title: "Telecom", icon: RadioTower },
  { title: "Information Technology", icon: Laptop },
];

export default function TelecomHighlight() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="relative z-10 w-full border-t border-ink/10 bg-white py-[clamp(5rem,13vh,9rem)]"
    >
      <div className="mx-auto max-w-shell px-5 lg:px-10">
        {/* Section marker — consistent with sibling sections */}
        <Reveal>
          <div className="flex items-center gap-4">
            <AccentMark className="h-3 w-3 shrink-0 text-accent" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
              Industries we serve
            </span>
            <span className="h-px flex-1 bg-ink/10" aria-hidden="true" />
          </div>
        </Reveal>

        <div className="mt-5 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-start lg:gap-16">
          {/* Left — the about text */}
          <div className="max-w-[48rem]">
            <Reveal>
              <h2
                id="industries-heading"
                className="text-balance text-[clamp(2rem,4vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink"
              >
                Engineering the systems{" "}
                <span className="text-accent">every industry</span> depends on.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-[58ch] text-[clamp(1rem,1.2vw,1.18rem)] font-medium leading-[1.6] text-ink/70">
                We help companies in healthcare, finance, aviation, telecom and
                beyond modernize their critical systems, bringing AI, digital
                engineering and quality engineering together in one team.
              </p>
            </Reveal>
          </div>

          {/* Right — the industries, a hairline-divided list beside the text */}
          <Reveal delay={0.14}>
            <ul className="grid gap-px overflow-hidden rounded-2xl border border-ink/12 bg-ink/10 sm:grid-cols-2">
              {INDUSTRIES.map((industry) => {
                const Icon = industry.icon;
                return (
                  <li
                    key={industry.title}
                    className="flex items-center gap-4 bg-paper px-5 py-4 transition-colors duration-200 hover:bg-white"
                  >
                    <Icon className="h-6 w-6 shrink-0 text-accent" strokeWidth={1.9} aria-hidden="true" />
                    <span className="text-[15px] font-bold leading-[1.25] tracking-[-0.01em] text-ink">
                      {industry.title}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        {/* CTAs — moved down, below the text and industries */}
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:mt-12">
            <Link
              href="/capabilities#services"
              className="group inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-accent bg-accent px-7 py-4 text-[15px] font-bold text-paper transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-600 hover:bg-accent-600"
            >
              Explore Our Services
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2.2}
              />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-ink/20 px-7 py-4 text-[15px] font-bold text-ink transition-colors duration-200 hover:border-ink/50 hover:bg-ink/[0.04]"
            >
              Talk to Our Team
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
