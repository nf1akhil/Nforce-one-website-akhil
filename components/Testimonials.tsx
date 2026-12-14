"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";
import { AccentMark } from "./icons";
import Reveal, { EASE } from "./Reveal";

/**
 * Testimonial slots. The brief requires real, approved testimonials and bans
 * placeholder quotes, images and videos — so these are honest scaffolds, ready
 * for approved quotes and attribution. No invented quotes or faces.
 */
const SLOTS = [0, 1, 2];

export default function Testimonials() {
  const reduce = useReducedMotion();
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative z-10 w-full border-t border-ink/10 bg-paper py-[clamp(5rem,13vh,9rem)]"
    >
      <div className="mx-auto max-w-shell px-5 lg:px-10">
        <Reveal>
          <div className="flex items-center gap-4">
            <AccentMark className="h-3 w-3 shrink-0 text-accent" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/50">
              Testimonials
            </span>
            <span className="h-px flex-1 bg-ink/10" aria-hidden="true" />
          </div>
        </Reveal>

        <div className="mt-12 max-w-[46rem]">
          <Reveal>
            <h2
              id="testimonials-heading"
              className="text-[clamp(1.9rem,3.6vw,3.2rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              In our clients&rsquo; <span className="text-accent">words</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-[54ch] text-[clamp(1rem,1.2vw,1.18rem)] font-medium leading-[1.6] text-ink/70">
              Real, approved testimonials only. We&rsquo;re collecting client
              sign-off before publishing, no placeholder quotes.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SLOTS.map((n, i) => (
            <motion.li
              key={n}
              initial={reduce ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.08 * i }}
              className="flex h-full flex-col rounded-2xl border border-ink/10 bg-paper p-6 lg:p-7"
            >
              <Quote className="h-7 w-7 text-ink/15" strokeWidth={1.75} aria-hidden="true" />

              <p className="mt-5 text-[13px] font-medium uppercase leading-[1.6] tracking-[0.1em] text-ink/35">
                Approved client testimonial pending
              </p>

              {/* Attribution — avatar + name slot */}
              <div className="mt-auto flex items-center gap-3 pt-8">
                <span
                  className="h-10 w-10 shrink-0 rounded-full border border-ink/10 bg-ink/[0.05]"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-[12px] font-bold uppercase tracking-[0.13em] text-ink/55">
                    Client name
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.13em] text-ink/35">
                    Role · on approval
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
