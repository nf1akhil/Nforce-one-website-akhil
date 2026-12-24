/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Service } from "./services";
import { AccentMark } from "./icons";

/**
 * ServiceView — a simple, single-screen service page body, rendered on the
 * paper (light) ground. Driven entirely by one Service record: hero (name,
 * tagline, overview, CTAs), a framed media window, and — when present — a
 * "how it works" step list and a capability list.
 */
export default function ServiceView({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <article className="relative w-full bg-paper">
      {/* Hero */}
      <header className="mx-auto max-w-shell px-5 pt-[clamp(6rem,12vh,8.5rem)] lg:px-10">
        <Link
          href="/capabilities#services"
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink/55 transition-colors duration-200 hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          All services
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:items-center">
          {/* Copy */}
          <div>
            <div className="flex items-center gap-2">
              <AccentMark className="h-2.5 w-2.5 text-accent" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/55">
                NForce One Service
              </span>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-paper">
                <Icon className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
              </span>
              <h1 className="text-[clamp(2rem,4.2vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink">
                {service.name}
              </h1>
            </div>

            <p className="mt-6 max-w-[42rem] text-[clamp(1.05rem,1.5vw,1.35rem)] font-semibold leading-[1.3] tracking-[-0.01em] text-ink">
              {service.tagline}
            </p>

            <div className="mt-5 max-w-[46rem] space-y-4">
              {service.overview.map((para, i) => (
                <p
                  key={i}
                  className="text-[clamp(0.98rem,1.1vw,1.1rem)] leading-[1.6] text-ink/70"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-[15px] font-bold text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-600"
              >
                Talk to our team
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.2}
                />
              </Link>
              <Link
                href="/capabilities#services"
                className="inline-flex items-center justify-center rounded-full border border-ink/20 px-6 py-3.5 text-[15px] font-bold text-ink transition-colors duration-200 hover:border-ink/45 hover:bg-ink/[0.04]"
              >
                Explore our capabilities
              </Link>
            </div>
          </div>

          {/* Media window */}
          <div className="relative overflow-hidden rounded-2xl bg-graphite p-3 shadow-[0_30px_60px_-30px_rgba(8,8,8,0.5)]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-white ring-1 ring-white/10">
              <img
                src={service.image}
                alt={`${service.name} illustration`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      {/* How it works */}
      {service.steps && service.steps.length > 0 && (
        <section className="mx-auto mt-[clamp(4rem,9vh,6rem)] max-w-shell px-5 lg:px-10">
          <h2 className="text-[clamp(1.5rem,2.6vw,2.2rem)] font-extrabold tracking-[-0.03em] text-ink">
            How it works
          </h2>
          <ol className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            {service.steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-[15px] font-bold text-paper">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[1.05rem] font-bold tracking-[-0.01em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[0.98rem] leading-[1.55] text-ink/65">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* What you get */}
      {service.features && service.features.length > 0 && (
        <section className="mx-auto mt-[clamp(4rem,9vh,6rem)] max-w-shell px-5 lg:px-10">
          <h2 className="text-[clamp(1.5rem,2.6vw,2.2rem)] font-extrabold tracking-[-0.03em] text-ink">
            What you get
          </h2>
          <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
            {service.features.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Check className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
                </span>
                <span className="text-[1rem] leading-[1.5] text-ink/75">{f}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="h-[clamp(4rem,9vh,6rem)]" />
    </article>
  );
}
