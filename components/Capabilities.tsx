"use client";

/* eslint-disable @next/next/no-img-element */
import { motion } from "framer-motion";
import { useReducedMotion } from "./reducedMotion";
import { AccentMark } from "./icons";

type Capability = {
  title: string;
  value: string;
  differentiator?: boolean;
};

const CAPABILITIES: Capability[] = [
  {
    title: "AI & Agentic Solutions",
    value: "AI that solves real business problems.",
  },
  {
    title: "Quality Engineering & AI Assurance",
    value: "Quality Engineering for software and AI you can trust.",
    differentiator: true,
  },
  {
    title: "Digital Engineering",
    value: "Build, modernize and integrate enterprise software.",
  },
  {
    title: "Data, Cloud & Enterprise Platforms",
    value: "The foundation that powers modern enterprise technology.",
  },
];

export default function Capabilities() {
  const reduce = useReducedMotion();
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden"
    >
      {/* The robotic hand on the left is the shared travel layer (SharedHand),
          which rides down from the hero and sits behind this content. On desktop
          a 52% spacer column keeps it clear of the copy; on mobile there is no
          such separation, so a paper scrim softens the hand to a faint texture
          behind the text to keep the heading and list legible. */}
      <div
        className="pointer-events-none absolute inset-0 z-[5] bg-paper/80 lg:hidden"
        aria-hidden="true"
      />

      {/* Content grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-shell flex-1 grid-cols-1 items-center gap-y-10 px-5 py-[clamp(4rem,10vh,7rem)] lg:grid-cols-[52%_48%] lg:gap-x-0 lg:px-10">
        {/* Spacer column under the hand on desktop */}
        <div className="hidden lg:block" aria-hidden="true" />

        {/* Right column: heading + the four capabilities as a connected spine */}
        <div className="flex flex-col">
          <motion.h2
            id="capabilities-heading"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20% 0px" }}
            transition={{ duration: 0.8, ease }}
            className="max-w-[20ch] text-[clamp(1.6rem,3.1vw,2.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink"
          >
            Engineering across
            <br />
            the whole <span className="text-accent">stack</span>
          </motion.h2>

          <ul className="relative mt-[clamp(2rem,4.5vh,3rem)] flex flex-col">
            {/* Connector spine */}
            <span
              className="absolute left-[6px] top-4 bottom-4 w-px bg-ink/15"
              aria-hidden="true"
            />
            {CAPABILITIES.map((cap, i) => (
              <motion.li
                key={cap.title}
                initial={reduce ? false : { opacity: 0, x: 22 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ duration: 0.65, ease, delay: 0.12 + i * 0.1 }}
                className="group relative grid grid-cols-[14px_1fr] items-start gap-x-5 py-[clamp(0.7rem,1.6vh,1.15rem)]"
              >
                {/* Node on the spine — points back toward the hand */}
                <span className="relative z-10 mt-1 flex h-3.5 w-3.5 items-center justify-center">
                  <AccentMark
                    className={`h-3.5 w-3.5 ${
                      cap.differentiator ? "text-accent" : "text-ink/45"
                    }`}
                  />
                </span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <h3 className="text-[clamp(1.05rem,1.55vw,1.4rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink">
                      {cap.title}
                    </h3>
                    {cap.differentiator && (
                      <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/5 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
                        Key differentiator
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-[clamp(0.9rem,1.05vw,1.05rem)] font-medium leading-[1.5] text-ink/65">
                    {cap.value}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
