/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "./services";
import { AccentMark } from "./icons";

/**
 * ServicesGrid — the services shown on the Capabilities page as a simple
 * responsive grid. Every card opens that service's page.
 */
export default function ServicesGrid() {
  return (
    <section
      id="services"
      aria-labelledby="services-grid-heading"
      className="relative w-full border-t border-ink/10 bg-paper py-[clamp(4rem,10vh,7rem)]"
    >
      <div className="mx-auto max-w-shell px-5 lg:px-10">
        <div className="max-w-[48rem]">
          <div className="flex items-center gap-2">
            <AccentMark className="h-2.5 w-2.5 text-accent" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/55">
              Services
            </span>
          </div>
          <h2
            id="services-grid-heading"
            className="mt-5 text-[clamp(1.8rem,3.4vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
          >
            The services we deliver
          </h2>
          <p className="mt-4 text-[clamp(1rem,1.2vw,1.15rem)] leading-[1.6] text-ink/65">
            One engineering team across the whole software lifecycle. Open any
            service to see what it covers and how we work.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const href = `/services/${s.slug}`;
            const Icon = s.icon;
            const inner = (
              <>
                <div className="relative aspect-[16/10] overflow-hidden border-b border-ink/10 bg-graphite">
                  <img
                    src={s.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/card:scale-[1.03]"
                  />
                  <span className="absolute bottom-4 left-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-paper text-ink shadow-[0_4px_14px_-4px_rgba(8,8,8,0.45)] ring-1 ring-ink/10 transition-colors duration-300 group-hover/card:bg-accent group-hover/card:text-paper group-focus-visible/card:bg-accent group-focus-visible/card:text-paper">
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[1.15rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-ink">
                      {s.name}
                    </h3>
                    <ArrowRight
                      className="mt-0.5 h-[18px] w-[18px] shrink-0 text-ink/35 transition-all duration-200 group-hover/card:translate-x-0.5 group-hover/card:text-accent"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-[0.98rem] leading-[1.5] text-ink/60">
                    {s.short}
                  </p>
                </div>
              </>
            );

            const cardClass =
              "group/card flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_1px_2px_rgba(8,8,8,0.04)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_28px_52px_-28px_rgba(8,8,8,0.4)]";

            return (
              <li key={s.slug}>
                <Link href={href} className={cardClass}>
                  {inner}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
