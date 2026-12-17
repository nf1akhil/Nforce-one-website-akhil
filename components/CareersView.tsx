"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ShieldAlert,
  GraduationCap,
  Layers,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import Reveal, { EASE } from "./Reveal";
import { AccentMark } from "./icons";

/* Culture, stated concretely — the brief bans generic employer-branding. */
type Culture = { title: string; body: string; icon: LucideIcon };
const CULTURE: Culture[] = [
  {
    title: "Work on systems that can't fail",
    body: "Telecom, payments, POS, AI in production. The software we ship has to hold up — that's the point.",
    icon: ShieldAlert,
  },
  {
    title: "Learning is part of delivery",
    body: "You grow across disciplines as you work, not in a side programme you never have time for.",
    icon: GraduationCap,
  },
  {
    title: "Across AI, QA and Digital Engineering",
    body: "Move between building software, testing it, and taking AI into production — not one narrow lane.",
    icon: Layers,
  },
  {
    title: "Ship our own products",
    body: "Beyond client work, we build our own products and accelerators. Engineers help shape them.",
    icon: Rocket,
  },
];

/* Discipline tracks you can grow in — mirrors the four capability pillars. */
const TRACKS = [
  "AI & Agentic Solutions",
  "Quality Engineering & AI Assurance",
  "Digital Engineering",
  "Data, Cloud & Enterprise Platforms",
  "Early-career & internships",
];

const HERO_FACTS = [
  "US + India teams",
  "AI · QA · Digital Engineering",
  "Work on our own products",
];

export default function CareersView() {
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
              Careers
            </span>
            <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.08 }}
            className="mt-10 max-w-[18ch] text-[clamp(2.2rem,5.2vw,4.3rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink"
          >
            Build things that <span className="text-accent">have to work</span>.
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.16 }}
            className="mt-6 max-w-[60ch] text-[clamp(1.05rem,1.35vw,1.25rem)] font-medium leading-[1.6] text-ink/65"
          >
            We engineer software enterprises can&apos;t afford to get wrong — telecom,
            payments, AI in production. If you want your work to matter and your
            standards to be the default, build it here.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.24 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Link
              href="#open-roles"
              className="group inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-accent bg-transparent px-7 py-4 text-[15px] font-bold text-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-paper"
            >
              See Open Roles
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2.2}
              />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-ink/20 px-7 py-4 text-[15px] font-bold text-ink transition-colors duration-200 hover:border-ink/55 hover:bg-ink/[0.04]"
            >
              Talk to Us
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

      {/* ──────────────── Why build here (culture) ──────────────── */}
      <section
        aria-labelledby="culture-heading"
        className="relative z-10 w-full border-y border-ink bg-ink py-[clamp(4.5rem,12vh,8rem)] text-paper"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-4">
              <AccentMark className="h-3 w-3 shrink-0 text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-paper/45">
                Why build here
              </span>
              <span className="h-px flex-1 bg-paper/15" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="culture-heading"
              className="mt-10 max-w-[22ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-paper"
            >
              An engineering culture, stated plainly.
            </h2>
          </Reveal>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {CULTURE.map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.title} delay={0.05 * i}>
                  <li className="flex h-full flex-col gap-4 rounded-2xl border border-paper/12 bg-paper/[0.03] p-6 transition-colors duration-200 hover:border-paper/25">
                    <Icon className="h-6 w-6 text-accent" strokeWidth={1.9} aria-hidden="true" />
                    <h3 className="text-[clamp(1.15rem,1.6vw,1.4rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-paper">
                      {c.title}
                    </h3>
                    <p className="text-[14.5px] font-medium leading-[1.55] text-paper/65">
                      {c.body}
                    </p>
                  </li>
                </Reveal>
              );
            })}
          </ul>

          {/* Working environment — honest pending slot (real US + India photos) */}
          <Reveal delay={0.1}>
            <div className="mt-4 flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-paper/15 bg-paper/[0.02] px-6 py-12 text-center">
              <div className="text-[12px] font-bold uppercase tracking-[0.16em] text-paper/55">
                Life at NForce One
              </div>
              <div className="max-w-[46ch] text-[11px] font-medium uppercase leading-[1.5] tracking-[0.14em] text-paper/35">
                Real team and workplace photographs — US &amp; India — to be added
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ──────────────── Where you'd grow (tracks) ──────────────── */}
      <section
        aria-labelledby="tracks-heading"
        className="relative w-full bg-paper py-[clamp(4.5rem,11vh,7.5rem)]"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-4">
              <AccentMark className="h-3 w-3 shrink-0 text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
                Where you&apos;d grow
              </span>
              <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="tracks-heading"
              className="mt-10 max-w-[22ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              Opportunities across every discipline we run.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-10 flex flex-wrap gap-3">
              {TRACKS.map((track) => (
                <li
                  key={track}
                  className="rounded-full border border-ink/15 px-5 py-2.5 text-[14px] font-semibold tracking-[-0.005em] text-ink/75 transition-colors duration-200 hover:border-ink/35 hover:text-ink"
                >
                  {track}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ──────────────── Open roles (honest pending + application path) ──────────────── */}
      <section
        id="open-roles"
        aria-labelledby="roles-heading"
        className="relative w-full scroll-mt-24 border-t border-ink/10 bg-paper py-[clamp(4.5rem,11vh,7.5rem)]"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-4">
              <AccentMark className="h-3 w-3 shrink-0 text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
                Open roles
              </span>
              <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="roles-heading"
              className="mt-10 max-w-[22ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              Current openings.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col items-start gap-6 rounded-2xl border border-dashed border-ink/20 bg-ink/[0.015] px-6 py-12 sm:px-10">
              <div className="text-[12px] font-bold uppercase tracking-[0.16em] text-ink/50">
                Live openings to be added
              </div>
              <p className="max-w-[52ch] text-[clamp(1rem,1.2vw,1.15rem)] font-medium leading-[1.55] text-ink/65">
                Don&apos;t see your role listed yet? We&apos;re always interested
                in strong engineers across AI, Quality Engineering and Digital
                Engineering. Send us where you want to make an impact.
              </p>
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-accent bg-transparent px-7 py-4 text-[15px] font-bold text-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-paper"
              >
                Apply or Introduce Yourself
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.2}
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ──────────────── Employee voices (honest pending slot) ──────────────── */}
      <section
        aria-labelledby="voices-heading"
        className="relative w-full border-t border-ink/10 bg-paper py-[clamp(4.5rem,11vh,7.5rem)]"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-4">
              <AccentMark className="h-3 w-3 shrink-0 text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
                Employee voices
              </span>
              <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="voices-heading"
              className="mt-10 max-w-[22ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              In our engineers&apos; words.
            </h2>
          </Reveal>

          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {[0, 1, 2].map((n) => (
              <Reveal key={n} delay={0.06 * n}>
                <li className="flex h-full flex-col gap-5 rounded-2xl border border-dashed border-ink/20 bg-ink/[0.015] p-6">
                  <div className="flex flex-col gap-2.5">
                    <div className="h-2.5 w-full rounded-full bg-ink/10" aria-hidden="true" />
                    <div className="h-2.5 w-full rounded-full bg-ink/10" aria-hidden="true" />
                    <div className="h-2.5 w-3/4 rounded-full bg-ink/10" aria-hidden="true" />
                  </div>
                  <div className="mt-auto flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-ink/[0.06]" aria-hidden="true" />
                    <div className="flex flex-col gap-1.5">
                      <div className="h-2.5 w-20 rounded-full bg-ink/12" aria-hidden="true" />
                      <div className="h-2 w-14 rounded-full bg-ink/10" aria-hidden="true" />
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.1}>
            <p className="mt-6 text-[12px] font-medium uppercase tracking-[0.14em] text-ink/40">
              Approved employee testimonials to be added — real voices only.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
