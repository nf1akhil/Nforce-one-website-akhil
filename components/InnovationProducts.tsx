"use client";

import { type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Compass,
  LayoutDashboard,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { AccentMark } from "./icons";

const EASE = [0.16, 1, 0.3, 1] as const;

type Product = {
  name: string;
  blurb: string;
  icon: LucideIcon;
};

/**
 * The four own-built products. Names and UI are still being confirmed (PRD §15),
 * so each card ships an honest "pending" media slot rather than a mock screenshot.
 */
const PRODUCTS: Product[] = [
  { name: "QForce AI", blurb: "AI-assisted Quality Engineering platform.", icon: ShieldCheck },
  { name: "Ask Navi", blurb: "Enterprise knowledge assistant.", icon: Compass },
  { name: "NForce Arena", blurb: "Delivery & engineering workspace.", icon: LayoutDashboard },
  { name: "AIKTRA", blurb: "AI accelerator.", icon: Zap },
];

const META = "Name to be confirmed · PRD §15";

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
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function InnovationProducts() {
  const reduce = useReducedMotion();
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative z-10 w-full border-t border-ink/10 bg-paper py-[clamp(5rem,13vh,9rem)]"
    >
      <div className="mx-auto max-w-shell px-5 lg:px-10">
        {/* Section marker — the house hairline-label device */}
        <Reveal>
          <div className="flex items-center gap-4">
            <AccentMark className="h-3 w-3 shrink-0 text-accent" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/50">
              Innovation &amp; products
            </span>
            <span className="h-px flex-1 bg-ink/10" aria-hidden="true" />
          </div>
        </Reveal>

        {/* Heading + supporting line, with the CTA set to the right on desktop */}
        <div className="mt-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[46rem]">
            <Reveal>
              <h2
                id="products-heading"
                className="text-[clamp(1.9rem,3.6vw,3.2rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
              >
                We build <span className="text-accent">our own</span> products and
                accelerators
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-[54ch] text-[clamp(1rem,1.2vw,1.18rem)] font-medium leading-[1.6] text-ink/70">
                Actual products — not generic innovation statements. Screenshots
                and demos follow once each product&rsquo;s UI is confirmed.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.16} className="shrink-0">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-[15px] font-bold text-paper transition-transform duration-200 hover:-translate-y-0.5"
            >
              Explore Our Products
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2.2}
              />
            </Link>
          </Reveal>
        </div>

        {/* Product cards */}
        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {PRODUCTS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.li
                key={p.name}
                initial={reduce ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-12% 0px" }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.08 * i }}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-paper"
              >
                  {/* Media slot — honest placeholder until the real product UI lands */}
                  <div className="relative flex aspect-[16/10] flex-col items-center justify-center gap-3 border-b border-ink/10 bg-ink/[0.035]">
                    <Icon
                      className="h-7 w-7 text-ink/25"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div className="text-center">
                      <div className="text-[12px] font-bold uppercase tracking-[0.16em] text-ink/55">
                        Product UI
                      </div>
                      <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-ink/35">
                        Pending confirmation
                      </div>
                    </div>
                  </div>

                  {/* Copy */}
                  <div className="flex flex-1 flex-col p-5 lg:p-6">
                    <h3 className="text-[clamp(1.15rem,1.5vw,1.4rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink">
                      {p.name}
                    </h3>
                    <p className="mt-2 text-[clamp(0.95rem,1.05vw,1.05rem)] font-medium leading-[1.5] text-ink/65">
                      {p.blurb}
                    </p>
                    <div className="mt-auto flex items-center gap-2 pt-6">
                      <AccentMark className="h-2.5 w-2.5 shrink-0 text-ink/30" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.13em] text-ink/40">
                        {META}
                      </span>
                    </div>
                  </div>
                </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
