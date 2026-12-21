"use client";

import Image from "next/image";
import { ShieldCheck, Globe2, Boxes, type LucideIcon } from "lucide-react";
import Reveal, { EASE } from "./Reveal";
import { motion, useReducedMotion } from "framer-motion";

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
    body: "US-based client leadership in Plano, Texas with engineering and delivery scale in Hyderabad, India — accountability and reach under one team.",
  },
  {
    icon: Boxes,
    title: "Our Own Products & Accelerators",
    body: "We build our own products and accelerators from the same engineering discipline we bring to every client engagement.",
  },
];

/* The evolution the company has made explicit: from a Quality Engineering
   foundation into Digital Engineering and AI. Era labels carry the sequence. */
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

/* Real NForce One team photographs from the project assets. No individual names
   or designations exist yet, so none are invented. */
type Scene = { src: string; caption: string };
const TEAM: Scene[] = [
  { src: "/images/team/nforceone-team-office.jpg", caption: "At the office" },
  { src: "/images/team/team-collaboration.jpg", caption: "Engineers collaborating" },
  { src: "/images/team/team-support-desk.jpg", caption: "Support & operations" },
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
              src="/images/about-office-hero.png"
              alt="The NForce One delivery hub in Hyderabad, India, at dusk"
              fill
              priority
              sizes="(max-width: 1680px) 100vw, 1680px"
              className="object-cover object-center"
            />
            {/* Dark overlay so the white heading stays clearly readable */}
            <div className="absolute inset-0 bg-ink/50" aria-hidden="true" />
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/25 to-ink/40"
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
          <div className="max-w-[60rem]">
            <Reveal>
              <h2 className="text-[clamp(1.9rem,4vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink">
                Built on engineering experience.{" "}
                <span className="text-ink/50">Focused on what comes next.</span>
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

          <div className="mt-[clamp(2.75rem,6vh,4.5rem)] grid gap-5 md:grid-cols-3">
            {HIGHLIGHTS.map((h, i) => {
              const Icon = h.icon;
              return (
                <Reveal key={h.title} delay={0.06 * i}>
                  <article className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_22px_48px_-30px_rgba(8,8,8,0.5)] lg:p-8">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-paper">
                      <Icon className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <h3 className="mt-7 text-[clamp(1.15rem,1.5vw,1.4rem)] font-bold leading-[1.18] tracking-[-0.02em] text-ink">
                      {h.title}
                    </h3>
                    <p className="mt-3 text-[15px] font-medium leading-[1.55] text-ink/60">
                      {h.body}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ──────────────── Our evolution (editorial three columns) ──────────────── */}
      <section
        aria-labelledby="evolution-heading"
        className="w-full border-t border-ink/10 bg-white py-[clamp(4rem,10vh,7rem)]"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <h2
              id="evolution-heading"
              className="max-w-[20ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-ink"
            >
              From a Quality Engineering foundation to AI.
            </h2>
          </Reveal>

          <div className="mt-[clamp(2.75rem,6vh,4.5rem)] grid gap-x-8 gap-y-12 md:grid-cols-3">
            {EVOLUTION.map((phase, i) => (
              <Reveal key={phase.title} delay={0.06 * i}>
                <div className="flex h-full flex-col border-t-2 border-ink/80 pt-6">
                  <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-accent">
                    {phase.era}
                  </span>
                  <h3 className="mt-3 text-[clamp(1.4rem,2.2vw,1.9rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink">
                    {phase.title}
                  </h3>
                  <p className="mt-4 max-w-[42ch] text-[15.5px] font-medium leading-[1.6] text-ink/60">
                    {phase.body}
                  </p>
                </div>
              </Reveal>
            ))}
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
              One team across Plano and Hyderabad — engineers, testers and product
              builders who bring the same discipline to every release.
            </p>
          </Reveal>

          <div className="mt-[clamp(2.75rem,6vh,4.5rem)] grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {TEAM.map((m, i) => (
              <Reveal key={m.src} delay={0.05 * i}>
                <figure className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-ink/10">
                  <Image
                    src={m.src}
                    alt={`NForce One — ${m.caption}`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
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
