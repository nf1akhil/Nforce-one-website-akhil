"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AccentMark } from "./icons";

const EASE = [0.16, 1, 0.3, 1] as const;

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <AccentMark className="h-3 w-3 shrink-0 text-accent" />
      <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/50">
        {children}
      </span>
      <span className="h-px flex-1 bg-ink/10" aria-hidden="true" />
    </div>
  );
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 0.75, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function AboutBody() {
  return (
    <div className="relative z-10 w-full bg-paper">
      {/* Our evolution */}
      <section className="relative w-full border-t border-ink/10 py-[clamp(4.5rem,11vh,8rem)]">
        <div className="mx-auto max-w-shell px-5 lg:px-10">
          <Reveal>
            <SectionLabel>Our evolution</SectionLabel>
          </Reveal>
          <div className="mt-12 max-w-[62ch]">
            <Reveal>
              <h2 className="text-[clamp(1.9rem,3.6vw,3.2rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink">
                Built on quality.{" "}
                <span className="text-accent">Grown into AI.</span>
              </h2>
              <p className="mt-6 max-w-[58ch] text-[clamp(1rem,1.2vw,1.18rem)] font-medium leading-[1.6] text-ink/70">
                We started where reliability is non-negotiable — quality and
                testing at enterprise scale — and grew into the AI and digital
                engineering work that depends on exactly that discipline.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="contact"
        className="relative w-full border-t border-ink/10 py-[clamp(5rem,13vh,9rem)]"
      >
        <div className="mx-auto max-w-shell px-5 lg:px-10">
          <Reveal>
            <h2 className="max-w-[20ch] text-[clamp(2rem,4.4vw,3.7rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink">
              Have a technology challenge?{" "}
              <span className="text-accent">Let&rsquo;s solve it.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-[58ch] text-[clamp(1rem,1.2vw,1.18rem)] font-medium leading-[1.6] text-ink/70">
              Building a new product, modernizing a platform, improving software
              quality or taking AI into production — tell us what you&rsquo;re
              trying to solve.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-[15px] font-bold text-paper transition-transform duration-200 hover:-translate-y-0.5"
              >
                Talk to Our Team
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.2}
                />
              </a>
              <a
                href="#capabilities"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-7 py-4 text-[15px] font-bold text-ink transition-colors duration-200 hover:border-ink/40 hover:bg-ink/[0.03]"
              >
                Explore Our Capabilities
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.2}
                />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
