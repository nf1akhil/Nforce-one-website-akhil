"use client";

import {
  MapPin,
  Globe2,
  Workflow,
  Layers,
  ClipboardCheck,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import { AccentMark } from "./icons";

type Model = { title: string; detail: string; icon: LucideIcon };

const DELIVERY_MODELS: Model[] = [
  {
    title: "Onshore",
    detail: "US-based client leadership and engineering, close to your teams.",
    icon: MapPin,
  },
  {
    title: "Offshore",
    detail: "Scalable engineering and delivery teams in India.",
    icon: Globe2,
  },
  {
    title: "Hybrid",
    detail: "Integrated teams working across both locations as one.",
    icon: Workflow,
  },
];

const ENGAGEMENT_MODELS: Model[] = [
  {
    title: "Managed Delivery",
    detail: "We own the outcome: scope, delivery and accountability end to end.",
    icon: Layers,
  },
  {
    title: "Project Delivery",
    detail: "A defined program delivered to milestones, budget and quality bars.",
    icon: ClipboardCheck,
  },
  {
    title: "Team Extension",
    detail: "Engineering capability that plugs into your teams and process.",
    icon: UserPlus,
  },
];

export default function DeliveryModel() {
  return (
    <section
      id="delivery-model"
      aria-labelledby="delivery-heading"
      className="relative z-10 w-full border-t border-ink/10 bg-paper py-[clamp(5rem,13vh,9rem)]"
    >
      <div className="mx-auto max-w-shell px-5 lg:px-10">
        <Reveal>
          <div className="flex items-center gap-4">
            <AccentMark className="h-3 w-3 shrink-0 text-accent" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/50">
              Delivery model &amp; how we engage
            </span>
            <span className="h-px flex-1 bg-ink/10" aria-hidden="true" />
          </div>
        </Reveal>

        <div className="mt-12 max-w-[46rem]">
          <Reveal>
            <h2
              id="delivery-heading"
              className="text-[clamp(1.9rem,3.6vw,3.2rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              One team. <span className="text-accent">Built around</span> your
              business.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-[56ch] text-[clamp(1rem,1.2vw,1.18rem)] font-medium leading-[1.6] text-ink/70">
              US-based client leadership and engineering teams in India, delivering
              technology programs with accountability, flexibility and scale.
            </p>
          </Reveal>
        </div>

        {/* Delivery models — US + India collaboration */}
        <div className="mt-14">
          <Reveal>
            <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/40">
              <span className="text-ink/70">Plano, US</span>
              <span className="h-px w-8 bg-ink/20 sm:w-14" aria-hidden="true" />
              <AccentMark className="h-2.5 w-2.5 text-accent" />
              <span className="h-px w-8 bg-ink/20 sm:w-14" aria-hidden="true" />
              <span className="text-ink/70">Hyderabad, India</span>
            </div>
          </Reveal>

          <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {DELIVERY_MODELS.map((m, i) => {
              const Icon = m.icon;
              return (
                <Reveal key={m.title} delay={0.07 * i}>
                  <li className="flex h-full flex-col rounded-2xl border border-ink/10 bg-paper p-6">
                    <Icon className="h-6 w-6 text-ink/70" strokeWidth={1.9} aria-hidden="true" />
                    <h3 className="mt-5 text-[clamp(1.15rem,1.6vw,1.4rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-[clamp(0.95rem,1.05vw,1.05rem)] font-medium leading-[1.5] text-ink/65">
                      {m.detail}
                    </p>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>

        {/* Engagement models */}
        <div className="mt-12">
          <Reveal>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/40">
              How we engage
            </h3>
          </Reveal>
          <ul className="mt-6 grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-3">
            {ENGAGEMENT_MODELS.map((m, i) => {
              const Icon = m.icon;
              return (
                <Reveal key={m.title} delay={0.07 * i}>
                  <li className="flex items-start gap-4 border-t border-ink/10 pt-6">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.9} aria-hidden="true" />
                    <div>
                      <h4 className="text-[clamp(1.05rem,1.3vw,1.2rem)] font-extrabold leading-[1.15] tracking-[-0.015em] text-ink">
                        {m.title}
                      </h4>
                      <p className="mt-1.5 text-[clamp(0.92rem,1vw,1rem)] font-medium leading-[1.5] text-ink/65">
                        {m.detail}
                      </p>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
