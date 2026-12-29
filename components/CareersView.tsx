"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotion } from "./reducedMotion";
import { ArrowRight } from "lucide-react";
import { EASE } from "./Reveal";
import { ROLES } from "./careersData";

export default function CareersView() {
  const reduce = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden bg-paper">
      <div className="mx-auto w-full max-w-shell px-5 pt-[clamp(3.5rem,9vh,6rem)] pb-[clamp(3.5rem,9vh,6.5rem)] lg:px-10">
        <div className="grid items-start gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(480px,560px)_minmax(0,0.08fr)]">
          {/* ── Left: the pitch + why build here ── */}
          <div>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.08 }}
              className="max-w-[18ch] text-[clamp(2.2rem,5.2vw,4.3rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink"
            >
              Join our <span className="text-accent">team</span>.
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.16 }}
              className="mt-6 max-w-[60ch] text-[clamp(1.05rem,1.35vw,1.25rem)] font-medium leading-[1.6] text-ink/65"
            >
              We engineer software enterprises can&apos;t afford to get wrong: telecom,
              payments, AI in production. If you want your work to matter and your
              standards to be the default, build it here.
            </motion.p>

            {/* ── Why build here ── */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.24 }}
              className="mt-12 border-t border-ink/10 pt-10"
            >
              <h2 className="max-w-[18ch] text-[clamp(2.2rem,5.2vw,4.3rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink">
                Why build <span className="text-accent">here</span>.
              </h2>
              <p className="mt-6 max-w-[60ch] text-[clamp(1.05rem,1.35vw,1.25rem)] font-medium leading-[1.6] text-ink/65">
                You&apos;ll work on systems that can&apos;t fail, like telecom, payments and
                AI in production, and grow across AI, QA and Digital Engineering as you
                deliver, not in a side programme. Beyond client work, we build our own
                products, and engineers help shape them.
              </p>
            </motion.div>
          </div>

          {/* ── Right: current openings (scrollable) ── */}
          <div className="relative lg:sticky lg:top-24">
            {/* ambient theme glow behind the panel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-accent/20 blur-3xl"
            />
            <motion.aside
              id="current-openings"
              aria-labelledby="openings-heading"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.2 }}
              className="relative scroll-mt-28 overflow-hidden rounded-3xl border border-ink/12 bg-white shadow-[0_1px_0_rgba(8,8,8,0.04),0_24px_48px_-28px_rgba(8,8,8,0.28)]"
            >
            <div className="flex items-center justify-between gap-4 border-b border-ink/10 px-7 py-5">
              <h2
                id="openings-heading"
                className="text-[13px] font-bold uppercase tracking-[0.18em] text-ink"
              >
                Current Openings
              </h2>
              <span className="inline-flex items-center rounded-full bg-accent px-4 py-1.5 text-[12px] font-bold tracking-[-0.005em] text-paper">
                {ROLES.length} {ROLES.length === 1 ? "opening" : "openings"}
              </span>
            </div>

            <ul
              data-lenis-prevent
              className="max-h-[clamp(360px,52vh,560px)] divide-y divide-ink/10 overflow-y-auto overscroll-contain"
            >
              {ROLES.map((role) => (
                <li key={role.slug}>
                  <Link
                    href={`/careers/${role.slug}`}
                    aria-label={`View ${role.title} role and apply`}
                    className="group flex items-center justify-between gap-5 px-7 py-6 transition-colors duration-200 hover:bg-ink/[0.025] focus:outline-none focus-visible:bg-ink/[0.025] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/40"
                  >
                    <div className="min-w-0">
                      <h3 className="text-[16.5px] font-extrabold leading-[1.3] tracking-[-0.015em] text-ink transition-colors duration-200 group-hover:text-accent">
                        {role.title}
                      </h3>
                      <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] font-semibold tracking-[-0.005em] text-ink/50">
                        <span className="text-accent">{role.category}</span>
                        <span aria-hidden="true" className="text-ink/25">
                          ·
                        </span>
                        <span>{role.type}</span>
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-paper"
                    >
                      <ArrowRight
                        className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5"
                        strokeWidth={2}
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="border-t border-ink/10 px-7 py-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-[13px] font-bold text-ink/60 transition-colors hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                Don&apos;t see your role? Introduce yourself
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
              </Link>
            </div>
            </motion.aside>
          </div>
        </div>
      </div>
    </section>
  );
}
