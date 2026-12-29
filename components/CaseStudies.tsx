"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "./reducedMotion";
import { AccentMark } from "./icons";
import Reveal, { EASE } from "./Reveal";

/**
 * Three case-study slots. The brief requires real, approved clients and
 * measurable outcomes and bans placeholders, so these ship as honest scaffolds
 * — the structure (client, challenge, what we delivered, measurable result) is
 * in place, ready to be filled with approved content. No fabricated clients or
 * numbers.
 */
const FIELDS = [
  { label: "Challenge", slot: "Approved summary pending" },
  { label: "What we delivered", slot: "Approved summary pending" },
] as const;

const CARDS = [0, 1, 2];

export default function CaseStudies() {
  const reduce = useReducedMotion();
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="relative z-10 w-full border-t border-ink/10 bg-paper py-[clamp(5rem,13vh,9rem)]"
    >
      <div className="mx-auto max-w-shell px-5 lg:px-10">
        <Reveal>
          <div className="flex items-center gap-4">
            <AccentMark className="h-3 w-3 shrink-0 text-accent" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/50">
              Case studies
            </span>
            <span className="h-px flex-1 bg-ink/10" aria-hidden="true" />
          </div>
        </Reveal>

        <div className="mt-12 max-w-[46rem]">
          <Reveal>
            <h2
              id="case-studies-heading"
              className="text-[clamp(1.9rem,3.6vw,3.2rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              Outcomes we can <span className="text-accent">measure</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-[54ch] text-[clamp(1rem,1.2vw,1.18rem)] font-medium leading-[1.6] text-ink/70">
              Three proof points, prioritizing measurable results over project
              descriptions. Approved client details are being finalized.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CARDS.map((n, i) => (
            <motion.li
              key={n}
              initial={reduce ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.08 * i }}
              className="flex h-full flex-col rounded-2xl border border-ink/10 bg-paper p-6 lg:p-7"
            >
              {/* Sector + client logo slot */}
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full border border-ink/12 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-ink/55">
                  Telecom
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/30">
                  Client logo · pending
                </span>
              </div>

              {/* Challenge / delivered */}
              <dl className="mt-7 flex flex-col gap-5">
                {FIELDS.map((f) => (
                  <div key={f.label}>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/45">
                      {f.label}
                    </dt>
                    <dd className="mt-1.5 text-[13px] font-medium uppercase tracking-[0.12em] text-ink/35">
                      {f.slot}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Measurable result — the point of the card */}
              <div className="mt-auto border-t border-ink/10 pt-6">
                <div className="flex items-baseline gap-1 text-ink/25">
                  <span className="text-[clamp(2.2rem,4vw,3rem)] font-extrabold leading-none tracking-[-0.04em] tabular-nums">
                    00
                  </span>
                  <span className="text-[clamp(1.4rem,2.4vw,1.9rem)] font-extrabold leading-none">
                    %
                  </span>
                </div>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/40">
                  Measurable result pending
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
