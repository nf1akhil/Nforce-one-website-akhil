"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Cpu,
  Radio,
  Boxes,
  Globe,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import Reveal, { EASE } from "./Reveal";
import { AccentMark } from "./icons";

/* The evolution the brief asks us to make explicit (section 9):
   from a Quality Engineering foundation into Digital Engineering and AI. */
type Phase = { era: string; title: string; body: string };
const EVOLUTION: Phase[] = [
  {
    era: "The foundation",
    title: "Quality Engineering",
    body: "More than two decades testing mission-critical software — telecom, payments, POS, IoT and enterprise systems. Quality Engineering became our discipline.",
  },
  {
    era: "The build",
    title: "Digital Engineering",
    body: "We extended from testing software to building and modernizing it: custom applications, product engineering, APIs and enterprise integration.",
  },
  {
    era: "Today",
    title: "AI & Agentic",
    body: "We design AI-powered applications and intelligent agents — and bring the same assurance discipline to testing the AI we build.",
  },
];

/* Concrete differentiators from the brief (section D), used as what we stand
   for — deliberately not generic "innovation and excellence" statements. */
type Principle = { title: string; body: string; icon: LucideIcon };
const PRINCIPLES: Principle[] = [
  {
    title: "Quality Engineering is in our DNA",
    body: "Two decades of it. Reliability and release confidence are where we started, not an afterthought.",
    icon: ShieldCheck,
  },
  {
    title: "We build AI and we test AI",
    body: "We ship AI applications and agents, and we bring real assurance to them — evaluation, safety and regression.",
    icon: Cpu,
  },
  {
    title: "Deep telecom domain experience",
    body: "OSS/BSS, customer experience, network and field operations — we know the systems telecom runs on.",
    icon: Radio,
  },
  {
    title: "We develop our own products",
    body: "Our own products and accelerators, built from the same engineering we bring to clients.",
    icon: Boxes,
  },
  {
    title: "US leadership, India delivery scale",
    body: "US-based client leadership with engineering and delivery teams in India — accountability and scale together.",
    icon: Globe,
  },
];

type Office = { city: string; region: string; role: string };
const OFFICES: Office[] = [
  { city: "Plano", region: "Texas, USA", role: "Client leadership & engineering" },
  { city: "Hyderabad", region: "India", role: "Engineering & delivery scale" },
];

const HERO_FACTS = [
  "20+ years of Quality Engineering",
  "US + India delivery",
  "Our own products & accelerators",
];

export default function AboutView() {
  const reduce = useReducedMotion();

  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="relative w-full overflow-hidden bg-paper">
        <div className="mx-auto w-full max-w-shell px-5 pt-[clamp(3.5rem,9vh,6rem)] pb-[clamp(3rem,7vh,5rem)] lg:px-10">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="flex items-center gap-4"
          >
            <AccentMark className="h-3 w-3 shrink-0 text-accent" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
              About NForce One
            </span>
            <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.08 }}
            className="mt-10 max-w-[20ch] text-[clamp(2.2rem,5.2vw,4.3rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink"
          >
            Built on engineering experience. Focused on{" "}
            <span className="text-accent">what comes next</span>.
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.16 }}
            className="mt-6 max-w-[62ch] text-[clamp(1.05rem,1.35vw,1.25rem)] font-medium leading-[1.6] text-ink/65"
          >
            NForce One is an enterprise technology partner built on more than two
            decades of Quality Engineering experience. Today, we bring together
            AI, Digital Engineering, Quality Engineering and enterprise
            technology to help businesses build, modernize and scale with
            confidence.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.24 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-[15px] font-bold text-paper transition-transform duration-200 hover:-translate-y-0.5"
            >
              Talk to an Expert
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2.2}
              />
            </Link>
            <Link
              href="/capabilities"
              className="inline-flex items-center justify-center rounded-full border border-ink/20 px-7 py-4 text-[15px] font-bold text-ink transition-colors duration-200 hover:border-ink/55 hover:bg-ink/[0.04]"
            >
              Explore Capabilities
            </Link>
          </motion.div>

          <motion.ul
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.32 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {HERO_FACTS.map((fact) => (
              <li key={fact} className="flex items-center gap-2.5">
                <AccentMark className="h-2.5 w-2.5 shrink-0 text-accent" />
                <span className="text-[13px] font-semibold tracking-[-0.005em] text-ink/70">
                  {fact}
                </span>
              </li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* ──────────────── Our evolution (dark band, timeline) ──────────────── */}
      <section
        aria-labelledby="evolution-heading"
        className="relative z-10 w-full border-y border-ink bg-ink py-[clamp(4.5rem,12vh,8rem)] text-paper"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-4">
              <AccentMark className="h-3 w-3 shrink-0 text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-paper/45">
                Our evolution
              </span>
              <span className="h-px flex-1 bg-paper/15" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="evolution-heading"
              className="mt-10 max-w-[24ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-paper"
            >
              From a Quality Engineering foundation to AI.
            </h2>
          </Reveal>

          <ol className="mt-14 flex flex-col border-t border-paper/15">
            {EVOLUTION.map((phase, i) => (
              <Reveal key={phase.title} delay={0.06 * i}>
                <li className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-5 border-b border-paper/12 py-[clamp(2rem,4vh,3rem)] lg:grid-cols-[auto_minmax(0,0.5fr)_minmax(0,1fr)] lg:gap-x-10">
                  <span className="relative z-10 mt-1.5 flex h-4 w-4 items-center justify-center">
                    <AccentMark className="h-4 w-4 text-accent" />
                  </span>
                  <div className="flex min-w-0 flex-col gap-4 lg:contents">
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-paper/45">
                        {phase.era}
                      </span>
                      <h3 className="mt-2 text-[clamp(1.5rem,2.4vw,2.2rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-paper">
                        {phase.title}
                      </h3>
                    </div>
                    <p className="min-w-0 max-w-[52ch] text-[clamp(1rem,1.15vw,1.15rem)] font-medium leading-[1.6] text-paper/65">
                      {phase.body}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ──────────────── What we stand for ──────────────── */}
      <section
        aria-labelledby="principles-heading"
        className="relative w-full bg-paper py-[clamp(4.5rem,11vh,7.5rem)]"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-4">
              <AccentMark className="h-3 w-3 shrink-0 text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
                What we stand for
              </span>
              <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="principles-heading"
              className="mt-10 max-w-[22ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              Five things that actually make us different.
            </h2>
          </Reveal>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={0.05 * i}>
                  <li className="flex h-full flex-col gap-4 rounded-2xl border border-ink/12 bg-ink/[0.015] p-6 transition-colors duration-200 hover:border-ink/25">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-ink/15 bg-paper">
                      <Icon className="h-6 w-6 text-accent" strokeWidth={1.9} aria-hidden="true" />
                    </div>
                    <h3 className="text-[clamp(1.1rem,1.5vw,1.3rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-ink">
                      {p.title}
                    </h3>
                    <p className="text-[14.5px] font-medium leading-[1.55] text-ink/65">
                      {p.body}
                    </p>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ──────────────── Delivery presence (US + India) ──────────────── */}
      <section
        aria-labelledby="presence-heading"
        className="relative w-full border-t border-ink/10 bg-paper py-[clamp(4.5rem,11vh,7.5rem)]"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-4">
              <AccentMark className="h-3 w-3 shrink-0 text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
                Delivery presence
              </span>
              <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="presence-heading"
              className="mt-10 max-w-[22ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              One team across the US and India.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {OFFICES.map((office, i) => (
              <Reveal key={office.city} delay={0.06 * i}>
                <div className="flex h-full flex-col gap-5 rounded-2xl border border-ink/12 bg-ink/[0.015] p-7">
                  <MapPin className="h-6 w-6 text-accent" strokeWidth={1.9} aria-hidden="true" />
                  <div>
                    <h3 className="text-[clamp(1.4rem,2vw,1.9rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-ink">
                      {office.city}
                    </h3>
                    <p className="mt-1 text-[14px] font-semibold uppercase tracking-[0.12em] text-ink/45">
                      {office.region}
                    </p>
                  </div>
                  <p className="mt-auto text-[15px] font-medium leading-[1.5] text-ink/65">
                    {office.role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── Leadership (honest pending slot) ──────────────── */}
      <section
        aria-labelledby="leadership-heading"
        className="relative w-full border-t border-ink/10 bg-paper py-[clamp(4.5rem,11vh,7.5rem)]"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-4">
              <AccentMark className="h-3 w-3 shrink-0 text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
                Leadership
              </span>
              <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="leadership-heading"
              className="mt-10 max-w-[22ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              The people accountable for the work.
            </h2>
          </Reveal>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((n) => (
              <Reveal key={n} delay={0.05 * n}>
                <li className="flex h-full flex-col gap-4 rounded-2xl border border-dashed border-ink/20 bg-ink/[0.015] p-5">
                  <div className="aspect-square w-full rounded-xl border border-ink/10 bg-ink/[0.04]" aria-hidden="true" />
                  <div className="flex flex-col gap-2">
                    <div className="h-3 w-3/5 rounded-full bg-ink/12" aria-hidden="true" />
                    <div className="h-2.5 w-2/5 rounded-full bg-ink/10" aria-hidden="true" />
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.1}>
            <p className="mt-6 text-[12px] font-medium uppercase tracking-[0.14em] text-ink/40">
              Leadership profiles and photographs to be added.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
