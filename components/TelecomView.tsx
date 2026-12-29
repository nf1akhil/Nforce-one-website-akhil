"use client";

import { Fragment } from "react";
import Link from "next/link";
import {
  motion,
} from "framer-motion";
import { useReducedMotion } from "./reducedMotion";
import {
  ArrowRight,
  Headset,
  Boxes,
  RadioTower,
  Wrench,
  Database,
  Network,
  ShieldCheck,
  Bot,
  Radio,
  LineChart,
  type LucideIcon,
} from "lucide-react";
import Reveal, { EASE } from "./Reveal";
import { AccentMark } from "./icons";

/* The telecom ecosystem flow the brief asks for (section 5):
   Customer Experience → OSS/BSS → Network → Field Operations → Data. */
type Stage = { title: string; icon: LucideIcon };
const ECOSYSTEM: Stage[] = [
  { title: "Customer Experience", icon: Headset },
  { title: "OSS / BSS", icon: Boxes },
  { title: "Network", icon: RadioTower },
  { title: "Field Operations", icon: Wrench },
  { title: "Data & Analytics", icon: Database },
];

/* The five major areas, with the real sub-points from the brief. */
type Area = { id: string; title: string; icon: LucideIcon; points: string[] };
const AREAS: Area[] = [
  {
    id: "oss-bss",
    title: "OSS/BSS Transformation",
    icon: Network,
    points: ["Ordering", "Billing", "Provisioning", "Activation", "Customer management"],
  },
  {
    id: "quality-engineering",
    title: "Telecom Quality Engineering",
    icon: ShieldCheck,
    points: [
      "Order-to-bill testing",
      "System integration testing",
      "Regression automation",
      "Performance & peak-load testing",
    ],
  },
  {
    id: "ai-cx",
    title: "AI & Customer Experience",
    icon: Bot,
    points: ["AI virtual agents", "IVR modernization", "Voice AI", "Conversational AI"],
  },
  {
    id: "network-field",
    title: "Network & Field Operations",
    icon: Radio,
    points: ["Network operations", "Field service workflows", "Operational automation"],
  },
  {
    id: "data-analytics",
    title: "Telecom Data & Analytics",
    icon: LineChart,
    points: ["Subscriber analytics", "Predictive network maintenance", "Operational intelligence"],
  },
];

/* Case-study shape from the brief (section F / 5): every card communicates
   client, challenge, what we delivered, and the measurable result. These stay
   honest pending slots until approved client names and validated outcomes land. */
const CASE_FIELDS = ["Client", "Business challenge", "What we delivered", "Measurable result"];

const HERO_FACTS = [
  "20+ years of Quality Engineering",
  "OSS/BSS to order-to-bill",
  "US + India delivery",
];

export default function TelecomView() {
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
              Telecom · our key differentiator
            </span>
            <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.08 }}
            className="mt-10 max-w-[20ch] text-[clamp(2.2rem,5.2vw,4.3rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink"
          >
            Engineering the systems{" "}
            <span className="text-accent">telecom companies</span> depend on.
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.16 }}
            className="mt-6 max-w-[62ch] text-[clamp(1.05rem,1.35vw,1.25rem)] font-medium leading-[1.6] text-ink/65"
          >
            NForce One brings deep telecom domain experience across OSS/BSS,
            customer experience, network operations and enterprise systems. We
            combine AI, Digital Engineering and Quality Engineering to help
            telecom companies modernize, integrate and improve mission-critical
            technology.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.24 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-accent bg-transparent px-7 py-4 text-[15px] font-bold text-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-paper"
            >
              Request a Telecom QA Assessment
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

      {/* ──────────────── Telecom ecosystem (dark signature band) ──────────────── */}
      <section
        aria-labelledby="ecosystem-heading"
        className="relative z-10 w-full border-y border-ink bg-ink py-[clamp(4.5rem,12vh,8rem)] text-paper"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-4">
              <AccentMark className="h-3 w-3 shrink-0 text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-paper/45">
                The telecom ecosystem
              </span>
              <span className="h-px flex-1 bg-paper/15" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h2
              id="ecosystem-heading"
              className="mt-10 max-w-[24ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-paper"
            >
              One engineering partner across the whole telecom stack.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-[58ch] text-[clamp(1rem,1.2vw,1.15rem)] font-medium leading-[1.6] text-paper/65">
              From the customer touchpoint through to the data that runs the
              network — we modernize, integrate and test each layer, and the
              handoffs between them.
            </p>
          </Reveal>

          {/* The flow: CX → OSS/BSS → Network → Field Operations → Data */}
          <Reveal delay={0.14}>
            <ol className="mt-14 flex flex-col gap-0 lg:flex-row lg:items-start">
              {ECOSYSTEM.map((stage, i) => {
                const Icon = stage.icon;
                const isLast = i === ECOSYSTEM.length - 1;
                return (
                  <Fragment key={stage.title}>
                    <li className="flex items-center gap-4 lg:flex-1 lg:flex-col lg:gap-5 lg:text-center">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-paper/15 bg-paper/[0.04]">
                        <Icon className="h-6 w-6 text-accent" strokeWidth={1.9} aria-hidden="true" />
                      </div>
                      <span className="text-[14px] font-bold leading-[1.25] tracking-[-0.01em] text-paper lg:max-w-[12ch]">
                        {stage.title}
                      </span>
                    </li>

                    {/* Connector — vertical on mobile, short horizontal track on desktop */}
                    {!isLast && (
                      <li
                        aria-hidden="true"
                        className="relative my-2 ml-7 h-8 w-px overflow-hidden bg-paper/15 lg:my-0 lg:ml-0 lg:mt-7 lg:h-px lg:w-16 lg:flex-none lg:self-start"
                      >
                        {!reduce && (
                          <>
                            <motion.span
                              className="absolute left-0 h-3 w-px bg-accent lg:hidden"
                              animate={{ top: ["-0.75rem", "100%"] }}
                              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                            />
                            <motion.span
                              className="absolute top-0 hidden h-px w-6 bg-accent lg:block"
                              animate={{ left: ["-1.5rem", "100%"] }}
                              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                            />
                          </>
                        )}
                      </li>
                    )}
                  </Fragment>
                );
              })}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ──────────────── Five major areas (spine list) ──────────────── */}
      <section
        aria-labelledby="areas-heading"
        className="relative w-full bg-paper py-[clamp(4.5rem,11vh,7.5rem)]"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-4">
              <AccentMark className="h-3 w-3 shrink-0 text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
                Where we go deep
              </span>
              <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="areas-heading"
              className="mt-10 max-w-[22ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              Five areas where telecom teams rely on us.
            </h2>
          </Reveal>

          <ul className="mt-12 flex flex-col border-t border-ink/15">
            {AREAS.map((area, i) => {
              const Icon = area.icon;
              return (
                <Reveal key={area.id} delay={0.04 * i}>
                  <li
                    id={area.id}
                    className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-5 border-b border-ink/12 py-[clamp(2rem,4vh,3rem)] lg:grid-cols-[auto_minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-10"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-ink/15 bg-paper">
                      <Icon className="h-6 w-6 text-accent" strokeWidth={1.9} aria-hidden="true" />
                    </div>

                    {/* Stacks on mobile; on desktop its children join the row grid */}
                    <div className="flex min-w-0 flex-col gap-5 lg:contents">
                      <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
                        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/40">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-2 text-[clamp(1.35rem,2.2vw,2rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink">
                          {area.title}
                        </h3>
                      </div>

                      <div className="min-w-0">
                        <ul className="flex flex-wrap gap-2">
                          {area.points.map((point) => (
                            <li
                              key={point}
                              className="rounded-full border border-ink/15 px-3.5 py-1.5 text-[12.5px] font-semibold leading-none tracking-[-0.005em] text-ink/70 transition-colors duration-200 hover:border-ink/35 hover:text-ink"
                            >
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ──────────────── Telecom case studies (honest pending slot) ──────────────── */}
      <section
        aria-labelledby="cases-heading"
        className="relative w-full border-t border-ink/10 bg-paper py-[clamp(4.5rem,11vh,7.5rem)]"
      >
        <div className="mx-auto w-full max-w-shell px-5 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-4">
              <AccentMark className="h-3 w-3 shrink-0 text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
                Telecom case studies
              </span>
              <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="cases-heading"
              className="mt-10 max-w-[24ch] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              Measurable outcomes, not project descriptions.
            </h2>
          </Reveal>

          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {[0, 1, 2].map((n) => (
              <Reveal key={n} delay={0.06 * n}>
                <li className="flex h-full flex-col gap-5 rounded-2xl border border-dashed border-ink/20 bg-ink/[0.015] p-6">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/40">
                    Telecom · case {String(n + 1).padStart(2, "0")}
                  </span>
                  <dl className="flex flex-1 flex-col gap-4">
                    {CASE_FIELDS.map((field) => (
                      <div key={field}>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink/50">
                          {field}
                        </dt>
                        <dd className="mt-1.5 h-2 w-full max-w-[85%] rounded-full bg-ink/10" aria-hidden="true" />
                      </div>
                    ))}
                  </dl>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.1}>
            <p className="mt-6 text-[12px] font-medium uppercase tracking-[0.14em] text-ink/40">
              Approved client names and validated outcomes to be added before launch.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
