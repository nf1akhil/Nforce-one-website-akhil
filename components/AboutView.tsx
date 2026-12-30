"use client";

import Image from "next/image";
import {
  ShieldCheck,
  Globe2,
  Boxes,
  Code2,
  BrainCircuit,
  type LucideIcon,
} from "lucide-react";
import Reveal, { EASE } from "./Reveal";
import { motion } from "framer-motion";
import { useReducedMotion } from "./reducedMotion";

/* ───────────────────────── Content (product truth) ─────────────────────────
   Existing NForce One About content, preserved. The redesign changes layout and
   typography only — no company facts invented. */

type Highlight = { icon: LucideIcon; title: string; body: string };
const HIGHLIGHTS: Highlight[] = [
  {
    icon: ShieldCheck,
    title: "20+ Years of Quality Engineering",
    body: "More than two decades testing mission-critical software across telecom, payments, POS, IoT and enterprise systems. Reliability is where we started, not an afterthought.",
  },
  {
    icon: Globe2,
    title: "US + India Delivery",
    body: "US-based client leadership in Plano, Texas with engineering and delivery scale in Hyderabad, India. Accountability and reach under one team.",
  },
  {
    icon: Boxes,
    title: "Our Own Products & Accelerators",
    body: "We build our own products and accelerators from the same engineering discipline we bring to every client engagement.",
  },
];

/* The evolution the company has made explicit: from a Quality Engineering
   foundation into Digital Engineering and AI. Era labels carry the sequence. */
type Phase = { era: string; title: string; body: string; icon: LucideIcon };
const EVOLUTION: Phase[] = [
  {
    era: "The foundation",
    title: "Quality Engineering",
    body: "More than two decades testing mission-critical software: telecom, payments, POS, IoT and enterprise systems. Quality Engineering became our discipline.",
    icon: ShieldCheck,
  },
  {
    era: "The build",
    title: "Digital Engineering",
    body: "We extended from testing software to building and modernizing it: custom applications, product engineering, APIs and enterprise integration.",
    icon: Code2,
  },
  {
    era: "Today",
    title: "AI & Agentic",
    body: "We design AI-powered applications and intelligent agents, and bring the same assurance discipline to testing the AI we build.",
    icon: BrainCircuit,
  },
];

/* Real NForce One team photographs from the project assets. No individual names
   or designations exist yet, so none are invented. */
type Scene = { src: string; caption: string; position?: string };
const TEAM: Scene[] = [
  { src: "/images/team/nforceone-team-office.jpg", caption: "At the office" },
  // Keep all three people in frame in the 4:5 card, nudged slightly right of the left edge.
  { src: "/images/team/team-collaboration.jpg", caption: "Engineers collaborating", position: "20% center" },
  { src: "/images/team/team-support-operations-wide.jpg", caption: "Support & operations" },
  { src: "/images/team/team-workstations.jpg", caption: "Engineering workstations" },
];

export default function AboutView() {
  const reduce = useReducedMotion();

  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="w-full bg-paper pt-[clamp(1.25rem,3vh,2rem)]">
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative h-[clamp(340px,46vw,440px)] w-full overflow-hidden rounded-[22px]"
          >
            <Image
              src="/images/offices-nfo.png"
              alt="The NForce One offices"
              fill
              priority
              sizes="(max-width: 1680px) 100vw, 1680px"
              className="object-cover object-center"
            />
            {/* Dark overlay so the white heading stays clearly readable */}
            <div className="absolute inset-0 bg-ink/35" aria-hidden="true" />
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/15 to-ink/25"
              aria-hidden="true"
            />
            <div className="absolute inset-0 flex items-center justify-center px-6">
              <h1 className="text-center text-[clamp(2.6rem,7vw,5.25rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-paper">
                About Us
              </h1>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ──────────────── Company introduction + highlights ──────────────── */}
      <section className="w-full bg-paper py-[clamp(3.5rem,9vh,6.5rem)]">
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <div className="grid items-start gap-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-2">
            <div className="max-w-[40rem]">
              <Reveal>
                <h2 className="text-[clamp(1.9rem,4vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink">
                  Built on engineering experience.{" "}
                  <span className="text-accent">Focused on what comes next.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="mt-7 max-w-[65ch] text-[clamp(1.05rem,1.35vw,1.3rem)] font-medium leading-[1.65] text-ink/65">
                  NForce One is an enterprise technology partner built on more than
                  two decades of Quality Engineering experience. Today, we bring
                  together AI, Digital Engineering, Quality Engineering and
                  enterprise technology to help businesses build, modernize and
                  scale with confidence.
                </p>
              </Reveal>
            </div>

            <div className="grid gap-5">
              {HIGHLIGHTS.map((h, i) => {
                const Icon = h.icon;
                return (
                  <Reveal key={h.title} delay={0.06 * i}>
                    <article className="group flex h-full items-start gap-5 rounded-2xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_22px_48px_-30px_rgba(8,8,8,0.5)] lg:p-7">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink text-paper">
                        <Icon className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-[clamp(1.15rem,1.5vw,1.4rem)] font-bold leading-[1.18] tracking-[-0.02em] text-ink">
                          {h.title}
                        </h3>
                        <p className="mt-2 text-[15px] font-medium leading-[1.55] text-ink/60">
                          {h.body}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────── Our evolution (diagonal timeline) ──────────────── */}
      <section
        aria-labelledby="evolution-heading"
        className="w-full overflow-x-clip border-t border-ink/10 bg-white py-[clamp(4rem,10vh,7rem)]"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-accent">
              Our Evolution
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="evolution-heading"
              className="mt-3 max-w-[20ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-ink"
            >
              From a Quality Engineering foundation to AI.
            </h2>
          </Reveal>

          {/* The path the company has walked — a line that flows up from a Quality
              Engineering foundation to AI, each phase marked with its badge on the
              curve. md+ renders the flowing roadmap; below md it collapses to a
              vertical spine with the phases stacked beside it. */}
          <div className="relative mt-[clamp(2.75rem,7vh,5rem)] md:h-[clamp(23rem,31vw,32rem)] md:mx-[calc(50%-50vw)] md:w-screen">
            {/* Flowing connector — the section's authored moment (draws on view).
                A gentle, minimal wave: three milestones sit level at the top; the
                line dips into two shallow, symmetric valleys between them. No tall
                peak — equal crests, small amplitude, smooth throughout. */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden h-full w-full text-accent md:block"
              viewBox="0 0 1200 675"
              preserveAspectRatio="none"
            >
              <motion.path
                d="M 0 140 C 50 140 100 140 150 140 C 235 140 300 250 375 250 C 460 250 520 140 600 140 C 680 140 740 250 825 250 C 900 250 965 140 1050 140 C 1100 140 1150 140 1200 140"
                fill="none"
                stroke="currentColor"
                strokeWidth={9}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: EASE }}
              />
            </svg>

            {/* Milestone badges sitting on the curve (md+) */}
            {EVOLUTION.map((phase, i) => {
              const Icon = phase.icon;
              const node = [
                { left: "12.5%", top: "20.7%" },
                { left: "50%", top: "20.7%" },
                { left: "87.5%", top: "20.7%" },
              ][i];
              return (
                // Outer span owns the centering transform; the inner motion.span
                // owns the scale animation, so Framer's inline transform can't
                // clobber the -translate-x/y-1/2 that sits the badge on the curve.
                <span
                  key={`badge-${phase.title}`}
                  aria-hidden="true"
                  style={{ left: node.left, top: node.top }}
                  className="absolute z-10 hidden h-[clamp(3rem,4vw,3.6rem)] w-[clamp(3rem,4vw,3.6rem)] -translate-x-1/2 -translate-y-1/2 md:block"
                >
                  <motion.span
                    className="flex h-full w-full items-center justify-center rounded-[34%] bg-white shadow-[0_16px_34px_-16px_rgba(8,8,8,0.45)] ring-1 ring-ink/5"
                    initial={reduce ? false : { scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.45 + i * 0.45 }}
                  >
                    <Icon className="h-[46%] w-[46%] text-ink" strokeWidth={1.8} />
                  </motion.span>
                </span>
              );
            })}

            {/* Mobile vertical spine (brand gradient), under the badges */}
            <span
              aria-hidden="true"
              className="absolute left-[23px] top-4 bottom-4 w-[2px] rounded-full bg-gradient-to-b from-accent/0 via-accent/70 to-accent/0 md:hidden"
            />

            <ol className="flex list-none flex-col gap-y-[clamp(2rem,5vh,2.75rem)] pl-0 md:block">
              {EVOLUTION.map((phase, i) => {
                const Icon = phase.icon;
                const place = [
                  "md:left-[4%] md:top-[31%] md:w-[clamp(13rem,15vw,15rem)]",
                  "md:left-[42%] md:top-[31%] md:w-[clamp(13rem,15vw,15rem)]",
                  "md:left-[80%] md:top-[31%] md:w-[clamp(12rem,14vw,14rem)]",
                ][i];
                return (
                  <li
                    key={phase.title}
                    className={`relative flex items-start gap-4 md:absolute md:flex-col md:gap-0 ${place}`}
                  >
                    {/* Mobile-only badge beside the spine */}
                    <span
                      aria-hidden="true"
                      className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[34%] bg-white shadow-[0_14px_28px_-16px_rgba(8,8,8,0.45)] ring-1 ring-ink/5 md:hidden"
                    >
                      <Icon className="h-5 w-5 text-ink" strokeWidth={1.8} aria-hidden="true" />
                    </span>

                    <Reveal delay={0.5 + i * 0.45} className="min-w-0 md:w-full">
                      <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-accent">
                        {phase.era}
                      </span>
                      <h3 className="mt-2 text-[clamp(1.35rem,2vw,1.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">
                        {phase.title}
                      </h3>
                      <p className="mt-2.5 max-w-[34ch] text-[15px] font-medium leading-[1.55] text-ink/60 md:max-w-none">
                        {phase.body}
                      </p>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* ──────────────── Our team (real photographs) ──────────────── */}
      <section
        aria-labelledby="team-heading"
        className="w-full border-t border-ink/10 bg-paper py-[clamp(4rem,10vh,7rem)]"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <h2
              id="team-heading"
              className="max-w-[22ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-ink"
            >
              The people behind the engineering.
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-5 max-w-[60ch] text-[clamp(1rem,1.2vw,1.2rem)] font-medium leading-[1.6] text-ink/60">
              One team across Plano and Hyderabad: engineers, testers and product
              builders who bring the same discipline to every release.
            </p>
          </Reveal>

          <div className="mt-[clamp(2.75rem,6vh,4.5rem)] grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {TEAM.map((m, i) => (
              <Reveal key={m.src} delay={0.05 * i}>
                <figure className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-ink/10">
                  <Image
                    src={m.src}
                    alt={`NForce One, ${m.caption}`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    style={m.position ? { objectPosition: m.position } : undefined}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent"
                    aria-hidden="true"
                  />
                  <figcaption className="absolute bottom-0 left-0 p-4 text-[12.5px] font-bold uppercase tracking-[0.12em] text-paper lg:p-5">
                    {m.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
