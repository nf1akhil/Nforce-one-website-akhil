"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AccentMark } from "./icons";

type SkillGroup = { label?: string; skills: string[] };

type Capability = {
  id: string;
  title: string;
  value: string;
  body: string;
  differentiator?: boolean;
  /** Set once a dedicated detail page exists for this capability. */
  href?: string;
  groups: SkillGroup[];
};

const CAPABILITIES: Capability[] = [
  {
    id: "ai-agentic-solutions",
    title: "AI & Agentic Solutions",
    value: "AI that solves real business problems.",
    body: "We design and build AI-powered applications, intelligent agents and automation that improve operations, customer experience and business processes.",
    groups: [
      {
        skills: [
          "Generative AI applications",
          "Agentic AI & multi-agent systems",
          "RAG & knowledge assistants",
          "Conversational & Voice AI",
          "Intelligent automation",
          "Enterprise AI integration",
        ],
      },
    ],
  },
  {
    id: "quality-engineering-ai-assurance",
    title: "Quality Engineering & AI Assurance",
    value: "Quality Engineering for software and AI you can trust.",
    body: "We improve software quality, reliability and release confidence through comprehensive testing, automation and AI assurance, for traditional software and emerging AI systems alike.",
    differentiator: true,
    href: "/capabilities/quality-engineering",
    groups: [
      {
        label: "Software Quality Engineering",
        skills: [
          "Functional & end-to-end testing",
          "Test automation",
          "API & integration testing",
          "Performance testing",
          "Mobile, web & compatibility testing",
          "Telecom, payments, POS & IoT testing",
          "Pega & SAP testing",
          "QA consulting & managed QA",
        ],
      },
      {
        label: "AI Assurance",
        skills: [
          "LLM evaluation",
          "RAG & hallucination testing",
          "Prompt regression",
          "Agentic AI testing",
          "Voice & IVR AI testing",
          "AI safety & security testing",
        ],
      },
    ],
  },
  {
    id: "digital-engineering",
    title: "Digital Engineering",
    value: "Build, modernize and integrate enterprise software.",
    body: "From concept to development, integration and ongoing improvement, we engineer the applications and platforms enterprises run on.",
    groups: [
      {
        skills: [
          "Custom application development",
          "Web & mobile applications",
          "Application modernization",
          "Product engineering",
          "APIs & microservices",
          "Enterprise integration",
          "Application support",
        ],
      },
    ],
  },
  {
    id: "data-cloud-enterprise-platforms",
    title: "Data, Cloud & Enterprise Platforms",
    value: "The foundation that powers modern enterprise technology.",
    body: "The data, cloud and platform backbone that supports AI and digital transformation across the enterprise.",
    groups: [
      {
        skills: [
          "Data engineering & analytics",
          "AWS, Azure & GCP",
          "DevOps & infrastructure automation",
          "MLOps",
          "SAP",
          "Pega",
          "Enterprise platform integration",
        ],
      },
    ],
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

function SkillPills({ skills }: { skills: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <li
          key={skill}
          className="rounded-full border border-ink/15 px-3.5 py-1.5 text-[12.5px] font-semibold leading-none tracking-[-0.005em] text-ink/70 transition-colors duration-200 hover:border-ink/35 hover:text-ink"
        >
          {skill}
        </li>
      ))}
    </ul>
  );
}

export default function CapabilitiesView() {
  const reduce = useReducedMotion();

  return (
    <section className="relative w-full bg-paper">
      {/* Lede */}
      <div className="mx-auto w-full max-w-shell px-5 pt-[clamp(3.5rem,9vh,6.5rem)] pb-[clamp(2.5rem,5vh,3.5rem)] lg:px-10">
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="max-w-[18ch] text-[clamp(2.2rem,5.2vw,4.1rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink"
        >
          Four capabilities that build, test and modernize{" "}
          <span className="text-accent">enterprise technology</span>
        </motion.h1>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: EASE, delay: 0.12 }}
          className="mt-6 max-w-[62ch] text-[clamp(1.05rem,1.35vw,1.25rem)] font-medium leading-[1.6] text-ink/65"
        >
          Consolidated from dozens of service pages into four that work as one.
          Each explains the business value, not just a list of technologies.
        </motion.p>
      </div>

      {/* The four capabilities as one connected spine */}
      <div
        id="capabilities-list"
        className="mx-auto w-full max-w-shell px-5 pb-[clamp(3.5rem,8vh,6rem)] lg:px-10"
      >
        <ul className="relative flex flex-col border-t border-ink/15">
          {CAPABILITIES.map((cap, i) => {
            const isFirst = i === 0;
            const isLast = i === CAPABILITIES.length - 1;
            return (
            <motion.li
              key={cap.id}
              id={cap.id}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.1 + i * 0.08 }}
              className="relative grid scroll-mt-28 grid-cols-[16px_minmax(0,1fr)] items-start gap-x-5 border-b border-ink/12 py-[clamp(2.25rem,4.5vh,3.5rem)] lg:grid-cols-[16px_minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-10"
            >
              {/* Connector spine segment — terminates at the first and last nodes */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-[7px] w-px bg-ink/25 ${
                  isFirst ? "top-[calc(clamp(2.25rem,4.5vh,3.5rem)+0.75rem)]" : "top-0"
                } ${
                  isLast ? "h-[calc(clamp(2.25rem,4.5vh,3.5rem)+0.75rem)]" : "bottom-0"
                }`}
              />
              {/* Spine node — sits on the spine at every width */}
              <span className="relative z-10 mt-1 flex h-4 w-4 items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-paper" aria-hidden="true" />
                <AccentMark
                  className={`relative h-4 w-4 ${
                    cap.differentiator ? "text-accent" : "text-ink/55"
                  }`}
                />
              </span>

              {/* Content — stacks on mobile; on desktop its children join the row grid */}
              <div className="flex min-w-0 flex-col gap-5 lg:contents">
                {/* Title + value + differentiator tag */}
                <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h2 className="text-[clamp(1.5rem,2.4vw,2.15rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-ink">
                      {cap.title}
                    </h2>
                    {cap.differentiator && (
                      <span className="inline-flex items-center rounded-full border border-accent/35 bg-accent/5 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
                        Key differentiator
                      </span>
                    )}
                  </div>
                  <p className="mt-3 max-w-[32ch] text-[clamp(1.05rem,1.3vw,1.3rem)] font-bold leading-[1.3] tracking-[-0.015em] text-ink">
                    {cap.value}
                  </p>
                </div>

                {/* Body + skill pills */}
                <div className="min-w-0">
                  <p className="max-w-[54ch] text-[clamp(0.98rem,1.1vw,1.1rem)] font-medium leading-[1.6] text-ink/65">
                    {cap.body}
                  </p>
                  <div className="mt-6 flex flex-col gap-5">
                    {cap.groups.map((group, gi) => (
                      <div key={group.label ?? `group-${gi}`}>
                        {group.label && (
                          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-ink/70">
                            {group.label}
                          </p>
                        )}
                        <SkillPills skills={group.skills} />
                      </div>
                    ))}
                  </div>
                  {cap.href && (
                    <Link
                      href={cap.href}
                      className="group mt-7 inline-flex items-center gap-2 text-[14px] font-bold text-ink transition-colors duration-200 hover:text-accent"
                    >
                      Explore {cap.title}
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={2.2}
                      />
                    </Link>
                  )}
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
