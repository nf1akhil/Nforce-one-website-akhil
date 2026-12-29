"use client";

/* eslint-disable @next/next/no-img-element */
import { type ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotion } from "./reducedMotion";
import { ArrowRight } from "lucide-react";
import { AccentMark } from "./icons";
import { SERVICES } from "./services";

const EASE = [0.16, 1, 0.3, 1] as const;
const META = "NForce One Service";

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

/**
 * NForce One's services, read from the shared services module. The lineup
 * auto-scrolls as a seamless marquee and pauses while hovered. Hovering a card
 * reveals a short description over it, and the card links to that service's
 * page. The track renders the lineup twice for the endless loop; the second
 * copy is inert (aria-hidden, not focusable).
 */
export default function InnovationServices() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative z-10 w-full border-t border-ink/10 bg-paper py-[clamp(5rem,13vh,9rem)]"
    >
      <div className="mx-auto max-w-shell px-5 lg:px-10">
        {/* Heading */}
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <h2
              id="services-heading"
              className="max-w-[46rem] text-[clamp(1.9rem,3.6vw,3.2rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              The services we <span className="text-accent">deliver</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-5 max-w-[42rem] text-[clamp(1rem,1.2vw,1.15rem)] leading-[1.6] text-ink/65">
              One engineering team across the whole software lifecycle — from
              quality and development to AI, data and managed operations.
            </p>
          </Reveal>
        </div>

        {/* Service cards — one continuous, auto-scrolling marquee that pauses on
            hover so a card can be read and opened. */}
        <div className="group relative mt-14 overflow-hidden py-3">
          <ul className="animate-marquee flex w-max will-change-transform group-hover:[animation-play-state:paused]">
            {[...SERVICES, ...SERVICES].map((s, i) => {
              const Icon = s.icon;
              const isDup = i >= SERVICES.length;
              const href = `/services/${s.slug}`;

              const cardClass =
                "group/card relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-graphite p-3 shadow-[0_22px_48px_-24px_rgba(8,8,8,0.5)] transition-[transform,box-shadow] duration-300 hover:-translate-y-2 hover:shadow-[0_34px_62px_-26px_rgba(8,8,8,0.58)]";

              const inner = (
                <>
                  {/* Media window */}
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-white ring-1 ring-white/10">
                    <img
                      src={s.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/card:scale-[1.04]"
                    />
                  </div>

                  {/* Default copy */}
                  <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-paper ring-1 ring-white/10 transition-colors duration-300 group-hover/card:bg-accent group-hover/card:ring-accent">
                        <Icon
                          className="h-[18px] w-[18px]"
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                      </span>
                      <h3 className="text-[clamp(1.15rem,1.5vw,1.4rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-paper">
                        {s.name}
                      </h3>
                    </div>
                    <p className="mt-3 text-[clamp(0.95rem,1.05vw,1.05rem)] font-medium leading-[1.5] text-paper/60">
                      {s.short}
                    </p>
                    <div className="mt-auto flex items-center gap-2 pt-6">
                      <AccentMark className="h-2.5 w-2.5 shrink-0 text-accent" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.13em] text-paper/55">
                        {META}
                      </span>
                    </div>
                  </div>

                  {/* Hover reveal — short description + open affordance */}
                  <div className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-4 rounded-2xl bg-ink/95 p-6 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-paper">
                        <Icon
                          className="h-[16px] w-[16px]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </span>
                      <h3 className="text-[1.15rem] font-extrabold leading-[1.1] tracking-[-0.02em] text-paper">
                        {s.name}
                      </h3>
                    </div>
                    <p className="text-[0.95rem] leading-[1.55] text-paper/75">
                      {s.hoverBlurb}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-accent">
                      View service
                      <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
                    </span>
                  </div>
                </>
              );

              const wrapperSize =
                "mr-5 flex w-[80vw] max-w-[340px] shrink-0 sm:w-[300px] lg:w-[320px]";

              return (
                <li
                  key={`${s.slug}-${i}`}
                  aria-hidden={isDup ? true : undefined}
                  className={wrapperSize}
                >
                  <Link
                    href={href}
                    tabIndex={isDup ? -1 : undefined}
                    className={cardClass}
                  >
                    {inner}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Edge fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-paper to-transparent lg:w-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-paper to-transparent lg:w-16"
          />
        </div>

        {/* CTA */}
        <Reveal delay={0.12} className="mt-14 flex justify-center">
          <Link
            href="/capabilities#services"
            className="group inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-accent bg-transparent px-7 py-4 text-[15px] font-bold text-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-paper"
          >
            Explore Our Services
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
