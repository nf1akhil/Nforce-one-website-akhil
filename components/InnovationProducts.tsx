"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Compass,
  Trophy,
  Zap,
  ListChecks,
  Eye,
  Clock,
  Shirt,
  type LucideIcon,
} from "lucide-react";
import { AccentMark } from "./icons";

const EASE = [0.16, 1, 0.3, 1] as const;

type Product = {
  name: string;
  blurb: string;
  icon: LucideIcon;
  image: string;
};

/**
 * NForce One's own-built products. Each card carries a purpose-built vector graphic
 * (public/images/products/*.svg) that depicts what the product does, drawn in the
 * house monochrome + single-red palette — a stand-in until real product screenshots
 * land. The lineup scrolls horizontally (prev/next controls) so it can grow without
 * reflowing the section.
 */
const PRODUCTS: Product[] = [
  { name: "QForce AI", blurb: "Automation testing tool.", icon: ShieldCheck, image: "/images/products/qforce-ai.svg" },
  { name: "Ask Navi", blurb: "Enterprise knowledge assistant.", icon: Compass, image: "/images/products/ask-navi.svg" },
  { name: "NForce Arena", blurb: "Tournament management application.", icon: Trophy, image: "/images/products/nforce-arena.svg" },
  { name: "AIKTRA", blurb: "Assistant platform & software management tools.", icon: Zap, image: "/images/products/aiktra.svg" },
  { name: "NForce Traction", blurb: "Keep track of all your tasks.", icon: ListChecks, image: "/images/products/nforce-traction.svg" },
  { name: "NForce Sync", blurb: "Employee work visibility, kept in sync.", icon: Eye, image: "/images/products/nforce-sync.svg" },
  { name: "NForce Pulse", blurb: "Keep track of employee timesheets.", icon: Clock, image: "/images/products/nforce-pulse.svg" },
  { name: "Modozo", blurb: "Fashion design-to-delivery management.", icon: Shirt, image: "/images/products/modozo.svg" },
];

const META = "NForce One Product";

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
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const sync = () => {
      const max = el.scrollWidth - el.clientWidth;
      setAtStart(el.scrollLeft <= 1);
      setAtEnd(el.scrollLeft >= max - 1);
    };
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  const page = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: reduce ? "auto" : "smooth" });
  };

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
                Actual products, not generic innovation statements. Screenshots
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

        {/* Scroll controls — the lineup grows horizontally instead of reflowing */}
        <div className="mt-14 flex justify-end">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => page(-1)}
              disabled={atStart}
              aria-label="Scroll to previous products"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/35 disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => page(1)}
              disabled={atEnd}
              aria-label="Scroll to next products"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/35 disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Product cards — one horizontal row, scrolled by the controls above */}
        <div className="relative mt-6">
          <ul
            ref={scrollerRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
          {PRODUCTS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.li
                key={p.name}
                data-card
                initial={reduce ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={reduce ? undefined : { y: -6 }}
                viewport={{ once: true, margin: "-12% 0px" }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.08 * i }}
                className="group flex w-[80vw] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-ink/10 bg-paper transition-colors duration-300 hover:border-ink/25 sm:w-[300px] lg:w-[320px]"
              >
                  {/* Media slot — a purpose-built vector graphic of the product,
                      drawn in the house palette. Swap for a real screenshot later. */}
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-ink/10 bg-ink/[0.02]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 left-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-paper text-ink shadow-sm">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
                    </span>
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

          {/* Edge fades — hint there is more of the row in either direction */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-paper to-transparent transition-opacity duration-300 ${atStart ? "opacity-0" : "opacity-100"}`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-paper to-transparent transition-opacity duration-300 ${atEnd ? "opacity-0" : "opacity-100"}`}
          />
        </div>
      </div>
    </section>
  );
}
