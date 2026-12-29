"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotion } from "./reducedMotion";
import {
  ArrowRight,
  ShieldCheck,
  Bot,
  CheckCircle2,
  Layers,
  Users,
  ClipboardCheck,
  type LucideIcon,
} from "lucide-react";
import Reveal, { EASE } from "./Reveal";
import { AccentMark } from "./icons";

/* The brief's key instruction for this page (section 4.2): separate conventional
   Quality Engineering from AI Assurance visually, while keeping them under one
   capability — so a visitor sees that NForce One tests both traditional software
   AND emerging AI systems. The two service sets below carry the real brief
   coverage, each item paired with the business value it delivers (not just a
   technology name). */
type Service = { name: string; value: string };

const SOFTWARE_QE: Service[] = [
  { name: "Functional & end-to-end testing", value: "Verify every workflow behaves correctly before a customer ever sees it." },
  { name: "Test automation", value: "Turn repeatable regression into fast, reliable automated suites." },
  { name: "API & integration testing", value: "Prove services and systems talk to each other correctly, under contract." },
  { name: "Performance testing", value: "Confirm the system holds up under real and peak load." },
  { name: "Mobile, web & compatibility testing", value: "Validate the experience across devices, browsers and OS versions." },
  { name: "Telecom, payments, POS & IoT testing", value: "Domain-deep testing for the systems these industries actually run on." },
  { name: "Pega & SAP testing", value: "Specialized assurance for enterprise platform implementations." },
  { name: "QA consulting & managed QA", value: "Stand up a quality practice, or hand the whole function to us." },
];

const AI_ASSURANCE: Service[] = [
  { name: "LLM evaluation", value: "Measure model accuracy, relevance and safety against real tasks." },
  { name: "RAG & hallucination testing", value: "Check retrieval grounding and catch fabricated answers." },
  { name: "Prompt regression", value: "Detect when a prompt or model change quietly breaks behavior." },
  { name: "Agentic AI testing", value: "Validate multi-step agents, tool use and decision paths." },
  { name: "Voice & IVR AI testing", value: "Test conversational and voice systems from end to end." },
  { name: "AI safety & security testing", value: "Probe for harmful output, bias and adversarial misuse." },
];

/* How teams bring us in — reflects the brief's "QA consulting and managed QA". */
type Engagement = { title: string; body: string; icon: LucideIcon };
const ENGAGEMENTS: Engagement[] = [
  {
    title: "Managed QA",
    body: "We own the quality function end to end, with reporting and clear release accountability.",
    icon: ClipboardCheck,
  },
  {
    title: "QA Consulting",
    body: "We assess your current practice and build the strategy, framework and automation to lift it.",
    icon: Layers,
  },
  {
    title: "Embedded engineers",
    body: "Our quality engineers join your teams and raise quality from inside the sprint.",
    icon: Users,
  },
];

const HERO_FACTS = [
  "20+ years of Quality Engineering",
  "Software + AI, one practice",
  "US + India delivery",
];

function ServiceList({ services }: { services: Service[] }) {
  return (
    <ul className="flex flex-col divide-y divide-ink/10 border-t border-ink/10">
      {services.map((service) => (
        <li key={service.name} className="flex items-start gap-3.5 py-4">
          <CheckCircle2
            className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent"
            strokeWidth={2}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="text-[15px] font-bold leading-[1.3] tracking-[-0.01em] text-ink">
              {service.name}
            </p>
            <p className="mt-1 text-[13.5px] font-medium leading-[1.5] text-ink/60">
              {service.value}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function QualityEngineeringView() {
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
              Capabilities · Quality Engineering &amp; AI Assurance
            </span>
            <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.06 }}
            className="mt-10"
          >
            <span className="inline-flex items-center rounded-full border border-accent/35 bg-accent/5 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-accent">
              Key differentiator
            </span>
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.12 }}
            className="mt-5 max-w-[20ch] text-[clamp(2.2rem,5.2vw,4.3rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink"
          >
            Quality Engineering for software and{" "}
            <span className="text-accent">AI you can trust.</span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.2 }}
            className="mt-6 max-w-[62ch] text-[clamp(1.05rem,1.35vw,1.25rem)] font-medium leading-[1.6] text-ink/65"
          >
            We help enterprises improve software quality, reliability and release
            confidence through comprehensive testing, automation and AI assurance
            — for the traditional software you already run and the AI systems
            you&apos;re putting into production.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.28 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-accent bg-transparent px-7 py-4 text-[15px] font-bold text-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-paper"
            >
              Request a QA Assessment
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2.2}
              />
            </Link>
            <Link
              href="/capabilities"
              className="inline-flex items-center justify-center rounded-full border border-ink/20 px-7 py-4 text-[15px] font-bold text-ink transition-colors duration-200 hover:border-ink/55 hover:bg-ink/[0.04]"
            >
              All Capabilities
            </Link>
          </motion.div>

          <motion.ul
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.36 }}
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

      {/* ───── Two halves of one practice (dark signature band) ───── */}
      <section
        aria-labelledby="two-halves-heading"
        className="relative z-10 w-full border-y border-ink bg-ink py-[clamp(4.5rem,12vh,8rem)] text-paper"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-4">
              <AccentMark className="h-3 w-3 shrink-0 text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-paper/45">
                One practice, two halves
              </span>
              <span className="h-px flex-1 bg-paper/15" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h2
              id="two-halves-heading"
              className="mt-10 max-w-[26ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-paper"
            >
              We test the software you run — and the AI you&apos;re building.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-[58ch] text-[clamp(1rem,1.2vw,1.15rem)] font-medium leading-[1.6] text-paper/65">
              Most partners do one or the other. We built both into a single
              quality practice, so the same rigor that proves your enterprise
              systems also governs the AI going into production beside them.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-4 lg:grid-cols-2">
            {[
              {
                tag: "Conventional",
                icon: ShieldCheck,
                title: "Software Quality Engineering",
                line: "Testing for the systems enterprises already depend on.",
              },
              {
                tag: "Emerging",
                icon: Bot,
                title: "AI Assurance",
                line: "Testing for the AI systems moving into production.",
              },
            ].map((half, i) => {
              const Icon = half.icon;
              return (
                <Reveal key={half.title} delay={0.06 * i}>
                  <div className="flex h-full flex-col gap-5 rounded-2xl border border-paper/15 bg-paper/[0.03] p-7">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-paper/15 bg-paper/[0.04]">
                        <Icon className="h-6 w-6 text-accent" strokeWidth={1.9} aria-hidden="true" />
                      </div>
                      <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-paper/40">
                        {half.tag}
                      </span>
                    </div>
                    <h3 className="text-[clamp(1.3rem,2vw,1.7rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-paper">
                      {half.title}
                    </h3>
                    <p className="text-[15px] font-medium leading-[1.55] text-paper/65">
                      {half.line}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───── What we cover (the two service sets in full) ───── */}
      <section
        aria-labelledby="coverage-heading"
        className="relative w-full bg-paper py-[clamp(4.5rem,11vh,7.5rem)]"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-4">
              <AccentMark className="h-3 w-3 shrink-0 text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
                What we cover
              </span>
              <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="coverage-heading"
              className="mt-10 max-w-[24ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              The full range, each tied to what it protects.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-2">
            <Reveal>
              <div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-accent" strokeWidth={2} aria-hidden="true" />
                  <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-ink/70">
                    Software Quality Engineering
                  </h3>
                </div>
                <div className="mt-5">
                  <ServiceList services={SOFTWARE_QE} />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div>
                <div className="flex items-center gap-3">
                  <Bot className="h-5 w-5 text-accent" strokeWidth={2} aria-hidden="true" />
                  <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-ink/70">
                    AI Assurance
                  </h3>
                </div>
                <div className="mt-5">
                  <ServiceList services={AI_ASSURANCE} />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───── How teams bring us in ───── */}
      <section
        aria-labelledby="engage-heading"
        className="relative w-full border-t border-ink/10 bg-paper py-[clamp(4.5rem,11vh,7.5rem)]"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-4">
              <AccentMark className="h-3 w-3 shrink-0 text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
                How teams bring us in
              </span>
              <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="engage-heading"
              className="mt-10 max-w-[22ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              Three ways to put quality to work.
            </h2>
          </Reveal>

          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {ENGAGEMENTS.map((mode, i) => {
              const Icon = mode.icon;
              return (
                <Reveal key={mode.title} delay={0.06 * i}>
                  <li className="flex h-full flex-col gap-5 rounded-2xl border border-ink/12 bg-paper p-7 transition-transform duration-200 hover:-translate-y-1">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-ink/15 bg-paper">
                      <Icon className="h-6 w-6 text-accent" strokeWidth={1.9} aria-hidden="true" />
                    </div>
                    <h3 className="text-[clamp(1.2rem,1.8vw,1.5rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-ink">
                      {mode.title}
                    </h3>
                    <p className="text-[14.5px] font-medium leading-[1.55] text-ink/65">
                      {mode.body}
                    </p>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ───── Client voices (honest pending slot) ───── */}
      <section
        aria-labelledby="voices-heading"
        className="relative w-full border-t border-ink/10 bg-paper py-[clamp(4.5rem,11vh,7.5rem)]"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-4">
              <AccentMark className="h-3 w-3 shrink-0 text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
                Client voices
              </span>
              <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="voices-heading"
              className="mt-10 max-w-[24ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              What quality leaders say about working with us.
            </h2>
          </Reveal>

          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {[0, 1].map((n) => (
              <Reveal key={n} delay={0.06 * n}>
                <li className="flex h-full flex-col gap-6 rounded-2xl border border-dashed border-ink/20 bg-ink/[0.015] p-7">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/40">
                    Testimonial {String(n + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-1 flex-col gap-2.5" aria-hidden="true">
                    <span className="h-2.5 w-full rounded-full bg-ink/10" />
                    <span className="h-2.5 w-[92%] rounded-full bg-ink/10" />
                    <span className="h-2.5 w-[78%] rounded-full bg-ink/10" />
                  </div>
                  <div className="flex items-center gap-3" aria-hidden="true">
                    <span className="h-10 w-10 shrink-0 rounded-full bg-ink/10" />
                    <div className="flex flex-col gap-1.5">
                      <span className="h-2 w-28 rounded-full bg-ink/10" />
                      <span className="h-2 w-20 rounded-full bg-ink/10" />
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.1}>
            <p className="mt-6 text-[12px] font-medium uppercase tracking-[0.14em] text-ink/40">
              Approved client testimonials to be added before launch.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
