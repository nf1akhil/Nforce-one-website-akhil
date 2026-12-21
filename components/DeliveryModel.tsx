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

const CARD_SHADOW =
  "shadow-[0_1px_2px_rgba(8,8,8,0.04),0_12px_30px_-18px_rgba(8,8,8,0.18)]";

function ModelCard({
  model,
  accent,
  delay,
}: {
  model: Model;
  accent: boolean;
  delay: number;
}) {
  const Icon = model.icon;
  return (
    <Reveal delay={delay}>
      <li
        className={`flex items-start gap-5 rounded-2xl bg-white p-6 sm:p-7 ${CARD_SHADOW}`}
      >
        <Icon
          className={`mt-0.5 h-6 w-6 shrink-0 ${accent ? "text-accent" : "text-ink/70"}`}
          strokeWidth={1.9}
          aria-hidden="true"
        />
        <div className="min-w-0">
          <h4 className="text-[clamp(1.1rem,1.4vw,1.3rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-ink">
            {model.title}
          </h4>
          <p className="mt-2 text-[clamp(0.95rem,1.05vw,1.05rem)] font-medium leading-[1.55] text-ink/65">
            {model.detail}
          </p>
        </div>
      </li>
    </Reveal>
  );
}

export default function DeliveryModel() {
  return (
    <section
      aria-labelledby="delivery-heading"
      className="relative z-10 w-full border-t border-ink/10 bg-paper py-[clamp(5rem,13vh,9rem)]"
    >
      <div className="mx-auto max-w-shell px-5 lg:px-10">
        {/* Heading */}
        <Reveal>
          <div className="mx-auto max-w-[46rem] text-center">
            <h2
              id="delivery-heading"
              className="text-[clamp(1.9rem,3.6vw,3.2rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              One team.
              <br />
              <span className="text-accent">Built around</span> your business.
            </h2>
            <p className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[12.5px] font-bold uppercase tracking-[0.16em] text-ink/70">
              <span>Plano, USA</span>
              <span className="h-px w-6 bg-ink/20" aria-hidden="true" />
              <AccentMark className="h-2 w-2 text-accent" />
              <span className="h-px w-6 bg-ink/20" aria-hidden="true" />
              <span>Hyderabad, India</span>
            </p>
          </div>
        </Reveal>

        {/* Two sections, each in its own container: where we operate / how we operate */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-8">
          {/* Where we operate */}
          <div className="rounded-3xl bg-ink/[0.035] p-6 sm:p-8">
            <Reveal>
              <h3 className="pb-5 text-center text-[clamp(1.3rem,1.9vw,1.6rem)] font-extrabold tracking-[-0.025em] text-ink">
                Where we operate
              </h3>
            </Reveal>
            <ul className="flex flex-col gap-4">
              {DELIVERY_MODELS.map((model, i) => (
                <ModelCard
                  key={model.title}
                  model={model}
                  accent={false}
                  delay={0.05 * i}
                />
              ))}
            </ul>
          </div>

          {/* How we operate */}
          <div className="rounded-3xl bg-ink/[0.035] p-6 sm:p-8">
            <Reveal>
              <h3 className="pb-5 text-center text-[clamp(1.3rem,1.9vw,1.6rem)] font-extrabold tracking-[-0.025em] text-ink">
                How we operate
              </h3>
            </Reveal>
            <ul className="flex flex-col gap-4">
              {ENGAGEMENT_MODELS.map((model, i) => (
                <ModelCard
                  key={model.title}
                  model={model}
                  accent
                  delay={0.05 * i}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
