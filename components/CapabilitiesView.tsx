"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useReducedMotion } from "./reducedMotion";
import {
  ArrowRight,
  BrainCircuit,
  ChevronDown,
  Code2,
  Database,
  FlipHorizontal2,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

type SkillGroup = { label?: string; skills: string[] };

type Capability = {
  id: string;
  title: string;
  value: string;
  body: string;
  icon: LucideIcon;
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
    icon: BrainCircuit,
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
    icon: ShieldCheck,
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
    icon: Code2,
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
    icon: Database,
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

/**
 * Cramped-cluster start pose per card, index-aligned to the resolved row order.
 * x is a percentage of the card's own width so the cluster converges without any
 * measurement; the overlap is a loose fan (not a tight stack) so each card's
 * iconed face stays legible. The red hero (1) and card 3 sit highest.
 */
const START = [
  { x: "124%", y: 44, rot: -9, scale: 1.06, z: 10 },
  { x: "40%", y: -32, rot: 5, scale: 1.07, z: 40 },
  { x: "-40%", y: 38, rot: -6, scale: 1.06, z: 20 },
  { x: "-124%", y: -28, rot: 8, scale: 1.07, z: 30 },
] as const;

/** The scroll fraction by which the cluster has fully resolved into the row. */
const RESOLVE = 0.6;

/** Enable the scroll choreography only where it belongs: wide, motion-allowed. */
function useChoreoEnabled() {
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return wide && !reduce;
}

function SkillPills({ skills, dark }: { skills: string[]; dark: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <li
          key={skill}
          className={`rounded-full border px-3 py-1.5 text-[12px] font-semibold leading-none tracking-[-0.005em] transition-colors duration-200 ${
            dark
              ? "border-white/30 text-white/85 hover:border-white/65 hover:text-white"
              : "border-ink/15 text-ink/70 hover:border-accent/45 hover:text-ink"
          }`}
        >
          {skill}
        </li>
      ))}
    </ul>
  );
}

function SkillGroups({ groups, dark }: { groups: SkillGroup[]; dark: boolean }) {
  return (
    <div className="flex flex-col gap-4">
      {groups.map((group, gi) => (
        <div key={group.label ?? `group-${gi}`}>
          {group.label && (
            <p
              className={`mb-2.5 text-[10.5px] font-bold uppercase tracking-[0.16em] ${
                dark ? "text-white/65" : "text-ink/55"
              }`}
            >
              {group.label}
            </p>
          )}
          <SkillPills skills={group.skills} dark={dark} />
        </div>
      ))}
    </div>
  );
}

function IconTile({ Icon, dark }: { Icon: LucideIcon; dark: boolean }) {
  return (
    <span
      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${
        dark
          ? "bg-white/15 text-white"
          : "bg-accent/10 text-accent group-hover:bg-accent/[0.18] group-focus-within:bg-accent/[0.18]"
      }`}
    >
      <Icon className="h-6 w-6" strokeWidth={1.6} />
    </span>
  );
}

function CardFooter({
  cap,
  dark,
  skillCount,
  enabled,
}: {
  cap: Capability;
  dark: boolean;
  skillCount: number;
  enabled: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-3 ${
        enabled ? "mt-auto pt-6" : "mt-6"
      }`}
    >
      {cap.href ? (
        <Link
          href={cap.href}
          className={`inline-flex items-center gap-2 text-[13.5px] font-bold transition-colors duration-200 ${
            dark ? "text-white hover:text-white/75" : "text-ink hover:text-accent"
          }`}
        >
          Explore
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={2.2}
          />
        </Link>
      ) : (
        <span
          className={`text-[13px] font-semibold ${
            dark ? "text-white/70" : "text-ink/45"
          }`}
        >
          {skillCount} capabilities
        </span>
      )}
      {enabled && (
        <span
          aria-hidden="true"
          className={`inline-flex h-7 w-7 items-center justify-center rounded-full border transition-colors duration-200 ${
            dark
              ? "border-white/30 text-white/80 group-hover:border-white group-hover:text-white group-focus-within:border-white group-focus-within:text-white"
              : "border-ink/15 text-ink/55 group-hover:border-accent group-hover:text-accent group-focus-within:border-accent group-focus-within:text-accent"
          }`}
        >
          <FlipHorizontal2 className="h-3.5 w-3.5" strokeWidth={2.4} />
        </span>
      )}
    </div>
  );
}

function CapabilityCard({
  cap,
  index,
  progress,
  enabled,
}: {
  cap: Capability;
  index: number;
  progress: MotionValue<number>;
  enabled: boolean;
}) {
  const s = START[index];
  // One red hero (the differentiator) anchors an otherwise light deck. `hero`
  // drives the full inverted treatment: white foreground on the signal-red surface.
  const hero = !!cap.differentiator;
  const skillCount = cap.groups.reduce((n, g) => n + g.skills.length, 0);

  // Hooks are called unconditionally; values bind to style only when enabled.
  const x = useTransform(progress, [0, RESOLVE], [s.x, "0%"]);
  const y = useTransform(progress, [0, RESOLVE], [s.y, 0]);
  const rotate = useTransform(progress, [0, RESOLVE], [s.rot, 0]);
  const scale = useTransform(progress, [0, RESOLVE], [s.scale, 1]);
  // The iconed face stays lit through the whole cluster; only the detail region
  // fades up as the card settles, so nothing ever reads as an empty box.
  const detailOpacity = useTransform(progress, [0.3, 0.58], [0, 1]);

  // Surface shared by both flip faces (and the static card). Text color rides
  // with it so a face is self-contained.
  const surface = hero
    ? "bg-accent text-white shadow-[0_24px_62px_-22px_rgba(217,0,0,0.55)]"
    : "bg-white text-ink shadow-[0_18px_46px_-24px_rgba(8,8,8,0.24)]";

  const header = (
    <div className="flex items-start justify-between gap-3">
      <IconTile Icon={cap.icon} dark={hero} />
      {cap.differentiator && (
        <span className="inline-flex items-center rounded-full bg-white px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-accent">
          Key differentiator
        </span>
      )}
    </div>
  );

  const underline = (
    <span
      aria-hidden="true"
      className={`mt-4 block h-[2px] w-10 rounded-full transition-all duration-300 group-hover:w-16 group-focus-within:w-16 ${
        hero ? "bg-white" : "bg-accent"
      }`}
    />
  );

  return (
    <motion.article
      tabIndex={0}
      aria-label={`${cap.title} — ${cap.value}`}
      style={enabled ? { x, y, rotate, scale, zIndex: s.z } : undefined}
      className={`group relative outline-none ${
        enabled
          ? "[perspective:1800px]"
          : `flex flex-col rounded-2xl p-7 transition-[box-shadow,transform] duration-300 hover:-translate-y-1 ${surface} ${
              hero
                ? "hover:shadow-[0_38px_88px_-26px_rgba(217,0,0,0.62)]"
                : "hover:shadow-[0_30px_70px_-26px_rgba(8,8,8,0.36)]"
            }`
      }`}
    >
      {enabled ? (
        /* Whole-card 3D flip. The outer article owns the scroll pose (its
           transform is written inline by Framer), so the flip rides an inner
           layer; two full faces each carry the surface, sit on the same box,
           and never reflow. Front settles on scroll; hover/focus turns it over
           to the skill set, which stays upright because it is its own face. */
        <div className="relative min-h-[clamp(440px,60vh,560px)] transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus-within:[transform:rotateY(180deg)]">
          {/* Front face */}
          <div
            className={`absolute inset-0 flex flex-col rounded-2xl p-7 [backface-visibility:hidden] ${surface}`}
          >
            {header}
            <h3 className="mt-6 text-[clamp(1.25rem,1.5vw,1.6rem)] font-extrabold leading-[1.06] tracking-[-0.03em]">
              {cap.title}
            </h3>
            {underline}
            <motion.div
              style={{ opacity: detailOpacity }}
              className="flex flex-1 flex-col"
            >
              <div className="mt-5">
                <p
                  className={`text-[clamp(0.98rem,1vw,1.1rem)] font-bold leading-[1.3] tracking-[-0.015em] ${
                    hero ? "text-white" : "text-ink"
                  }`}
                >
                  {cap.value}
                </p>
                <p
                  className={`mt-3 text-[13.5px] font-medium leading-[1.55] ${
                    hero ? "text-white/85" : "text-ink/60"
                  }`}
                >
                  {cap.body}
                </p>
              </div>
              <CardFooter cap={cap} dark={hero} skillCount={skillCount} enabled />
            </motion.div>
          </div>

          {/* Back face — the full skill set, pre-rotated so it lands upright */}
          <div
            className={`absolute inset-0 flex flex-col rounded-2xl p-7 [backface-visibility:hidden] [transform:rotateY(180deg)] ${surface}`}
          >
            <p className="text-[clamp(1.25rem,1.5vw,1.6rem)] font-extrabold leading-[1.06] tracking-[-0.03em]">
              {cap.title}
            </p>
            {underline}
            <div className="relative mt-5 flex-1 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_93%,transparent)]">
              <SkillGroups groups={cap.groups} dark={hero} />
            </div>
            <CardFooter cap={cap} dark={hero} skillCount={skillCount} enabled />
          </div>
        </div>
      ) : (
        <>
          {header}
          <h3 className="mt-6 text-[clamp(1.25rem,1.5vw,1.6rem)] font-extrabold leading-[1.06] tracking-[-0.03em]">
            {cap.title}
          </h3>
          {underline}
          <p
            className={`mt-5 text-[clamp(0.98rem,1vw,1.1rem)] font-bold leading-[1.3] tracking-[-0.015em] ${
              hero ? "text-white" : "text-ink"
            }`}
          >
            {cap.value}
          </p>
          <p
            className={`mt-3 text-[13.5px] font-medium leading-[1.55] ${
              hero ? "text-white/85" : "text-ink/60"
            }`}
          >
            {cap.body}
          </p>
          <div className="mt-6">
            <SkillGroups groups={cap.groups} dark={hero} />
          </div>
          {cap.href && (
            <CardFooter
              cap={cap}
              dark={hero}
              skillCount={skillCount}
              enabled={false}
            />
          )}
        </>
      )}
    </motion.article>
  );
}

export default function CapabilitiesView() {
  const reduce = useReducedMotion();
  const enabled = useChoreoEnabled();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section className="relative w-full bg-paper">
      {/* Hero — the headline, centered, with room to breathe above it */}
      <div className="mx-auto flex min-h-[clamp(58vh,72vh,80vh)] w-full max-w-shell flex-col items-center justify-center px-5 pb-[clamp(2rem,6vh,4rem)] pt-[clamp(6.5rem,17vh,11rem)] text-center lg:px-10">
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mx-auto max-w-[34ch] [text-wrap:balance] text-[clamp(2.4rem,5.4vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.038em] text-ink"
        >
          Capabilities that build, test and modernize{" "}
          <span className="text-accent">enterprise technology</span>
        </motion.h1>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.12 }}
          className="mx-auto mt-6 max-w-[56ch] text-[clamp(1.05rem,1.35vw,1.3rem)] font-medium leading-[1.6] text-ink/60"
        >
          Consolidated from dozens of service pages into four that work as one.
          Each explains the business value, not just a list of technologies.
        </motion.p>
        {enabled && (
          <motion.span
            aria-hidden="true"
            className="mt-[clamp(2.5rem,6vh,4rem)] text-ink/35"
            animate={{ y: [0, 9, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-6 w-6" strokeWidth={1.8} />
          </motion.span>
        )}
      </div>

      {/* The four capabilities — a designed deck that resolves into one row */}
      <div ref={ref} className={enabled ? "relative h-[240vh]" : "relative"}>
        <div
          className={
            enabled
              ? "sticky top-0 flex h-[100svh] items-center overflow-visible px-5 lg:px-10"
              : "px-5 pb-[clamp(4rem,10vh,7rem)] lg:px-10"
          }
        >
          <div className="mx-auto w-full max-w-shell">
            <div
              className={
                enabled
                  ? "relative grid grid-cols-4 items-stretch gap-6"
                  : "grid grid-cols-1 gap-6 sm:grid-cols-2"
              }
            >
              {CAPABILITIES.map((cap, i) => (
                <CapabilityCard
                  key={cap.id}
                  cap={cap}
                  index={i}
                  progress={scrollYProgress}
                  enabled={enabled}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
