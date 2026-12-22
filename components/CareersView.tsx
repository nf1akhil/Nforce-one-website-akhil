"use client";

import { useState } from "react";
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

const HERO_FACTS = [
  "US + India teams",
  "AI · QA · Digital Engineering",
  "Work on our own products",
];

/* Current openings — filterable by the disciplines we actually run. */
type Category =
  | "Quality Engineering"
  | "AI & Agentic"
  | "Digital Engineering"
  | "Early career";
type Role = { title: string; category: Category; type: string };

const FILTERS: ("All" | Category)[] = [
  "All",
  "Quality Engineering",
  "AI & Agentic",
  "Digital Engineering",
  "Early career",
];

const ROLES: Role[] = [
  { title: "QA Manager", category: "Quality Engineering", type: "Full-time" },
  { title: "Senior QA Automation Engineer", category: "Quality Engineering", type: "Full-time" },
  { title: "Software Development Engineer in Test (SDET)", category: "Quality Engineering", type: "Full-time" },
  { title: "Senior Automation Tester", category: "Quality Engineering", type: "Full-time" },
  { title: "Mobile Application QA Engineer", category: "Quality Engineering", type: "Full-time" },
  { title: "Performance Tester", category: "Quality Engineering", type: "Full-time" },
  { title: "Full Stack AI Application Engineer", category: "AI & Agentic", type: "Full-time" },
  { title: "PEGA Developer", category: "Digital Engineering", type: "Full-time" },
  { title: "Associate Engineer Intern", category: "Early career", type: "Internship" },
];

export default function CareersView() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<"All" | Category>("All");
  const filtered =
    active === "All" ? ROLES : ROLES.filter((r) => r.category === active);

  return (
    <>
      {/* ──────────────────────────── Hero ──────────────────────────── */}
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
              className="group inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-accent bg-transparent px-7 py-4 text-[15px] font-bold text-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              See Open Roles
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2.2}
              />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-ink/20 px-7 py-4 text-[15px] font-bold text-ink transition-colors duration-200 hover:border-ink/55 hover:bg-ink/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/30 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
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
                  <li className="flex h-full flex-col gap-4 rounded-2xl border border-paper/12 bg-paper/[0.03] p-6 transition-colors duration-200 hover:border-paper/25 sm:p-7">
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
        </div>
      </section>

      {/* ──────────────── Open roles (the 9 current openings) ──────────────── */}
      <section
        id="open-roles"
        aria-labelledby="roles-heading"
        className="relative w-full scroll-mt-24 bg-paper py-[clamp(4.5rem,11vh,7.5rem)]"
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
              className="mt-10 max-w-[24ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              Nine roles open right now.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-[56ch] text-[clamp(1rem,1.2vw,1.15rem)] font-medium leading-[1.55] text-ink/60">
              Across Quality Engineering, AI and Digital Engineering, with teams
              in the US and India. Filter by where you want to build.
            </p>
          </Reveal>

          {/* Discipline filter */}
          <Reveal delay={0.14}>
            <div
              role="group"
              aria-label="Filter roles by discipline"
              className="mt-9 flex flex-wrap gap-2.5"
            >
              {FILTERS.map((f) => {
                const count =
                  f === "All"
                    ? ROLES.length
                    : ROLES.filter((r) => r.category === f).length;
                const isActive = active === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setActive(f)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13.5px] font-bold tracking-[-0.005em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper ${
                      isActive
                        ? "border-ink bg-ink text-paper"
                        : "border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink"
                    }`}
                  >
                    {f}
                    <span
                      className={`text-[11px] font-bold tabular-nums ${
                        isActive ? "text-paper/55" : "text-ink/35"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Role list */}
          <Reveal delay={0.18}>
            <motion.ul
              key={active}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mt-8 divide-y divide-ink/10 overflow-hidden rounded-2xl border border-ink/10 bg-white"
            >
              {filtered.map((role) => (
                <li key={role.title}>
                  <Link
                    href="/contact"
                    aria-label={`Apply for ${role.title}`}
                    className="group flex items-center justify-between gap-5 px-6 py-5 transition-colors duration-200 hover:bg-ink/[0.025] focus:outline-none focus-visible:bg-ink/[0.025] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/40 sm:px-8 sm:py-6"
                  >
                    <div className="min-w-0">
                      <h3 className="text-[clamp(1.1rem,1.5vw,1.3rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-ink transition-colors duration-200 group-hover:text-accent">
                        {role.title}
                      </h3>
                      <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-semibold tracking-[-0.005em] text-ink/50">
                        <span className="text-accent">{role.category}</span>
                        <span aria-hidden="true" className="text-ink/25">
                          ·
                        </span>
                        <span>{role.type}</span>
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-paper"
                    >
                      <ArrowRight
                        className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5"
                        strokeWidth={2}
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </motion.ul>
          </Reveal>

          <Reveal delay={0.22}>
            <p className="mt-8 text-[15px] font-medium leading-[1.55] text-ink/60">
              Don&apos;t see your role? We&apos;re always interested in strong
              engineers across AI, QA and Digital Engineering.{" "}
              <Link
                href="/contact"
                className="font-bold text-accent underline decoration-accent/30 decoration-2 underline-offset-4 transition-colors hover:decoration-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                Introduce yourself →
              </Link>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
