"use client";

import { type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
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
 * land. The lineup auto-scrolls horizontally as a seamless, continuous marquee
 * (no manual controls); it pauses while hovered so a card can be read.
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
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative z-10 w-full border-t border-ink/10 bg-paper py-[clamp(5rem,13vh,9rem)]"
    >
      <div className="mx-auto max-w-shell px-5 lg:px-10">
        {/* Heading + supporting line — centered above the lineup */}
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <h2
              id="products-heading"
              className="max-w-[46rem] text-[clamp(1.9rem,3.6vw,3.2rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              We build <span className="text-accent">our own</span> products and
              accelerators
            </h2>
          </Reveal>
        </div>

        {/* Product cards — one continuous, auto-scrolling marquee. The track
            renders the lineup twice so translating it by one copy and looping
            reads as an endless row. It pauses while hovered. */}
        <div className="group relative mt-14 overflow-hidden py-3">
          <ul className="animate-marquee flex w-max will-change-transform group-hover:[animation-play-state:paused]">
            {[...PRODUCTS, ...PRODUCTS].map((p, i) => {
              const Icon = p.icon;
              return (
                <li
                  key={`${p.name}-${i}`}
                  aria-hidden={i >= PRODUCTS.length ? true : undefined}
                  className="group/card mr-5 flex w-[80vw] max-w-[340px] shrink-0 flex-col overflow-hidden rounded-2xl bg-graphite p-3 shadow-[0_22px_48px_-24px_rgba(8,8,8,0.5)] transition-[transform,box-shadow] duration-300 hover:-translate-y-2 hover:shadow-[0_34px_62px_-26px_rgba(8,8,8,0.58)] sm:w-[300px] lg:w-[320px]"
                >
                  {/* Media window — the product's purpose-built vector graphic,
                      framed as a screen inset into the dark card. Swap for a real
                      screenshot later. */}
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-white ring-1 ring-white/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/card:scale-[1.04]"
                    />
                  </div>

                  {/* Copy — on the dark surface */}
                  <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-paper ring-1 ring-white/10 transition-colors duration-300 group-hover/card:bg-accent group-hover/card:ring-accent">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
                      </span>
                      <h3 className="text-[clamp(1.15rem,1.5vw,1.4rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-paper">
                        {p.name}
                      </h3>
                    </div>
                    <p className="mt-3 text-[clamp(0.95rem,1.05vw,1.05rem)] font-medium leading-[1.5] text-paper/60">
                      {p.blurb}
                    </p>
                    <div className="mt-auto flex items-center gap-2 pt-6">
                      <AccentMark className="h-2.5 w-2.5 shrink-0 text-accent" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.13em] text-paper/55">
                        {META}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Edge fades — soften where the endless row leaves the frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-paper to-transparent lg:w-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-paper to-transparent lg:w-16"
          />
        </div>

        {/* CTA — centered below the lineup */}
        <Reveal delay={0.12} className="mt-14 flex justify-center">
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-accent bg-transparent px-7 py-4 text-[15px] font-bold text-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-paper"
          >
            Explore Our Products
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={2.2}
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
