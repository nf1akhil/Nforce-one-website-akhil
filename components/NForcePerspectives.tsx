"use client";

import { type CSSProperties, type SVGProps } from "react";
import Link from "next/link";
import { ArrowRight, Share2 } from "lucide-react";
import Reveal from "./Reveal";
import { AccentMark } from "./icons";

/**
 * NForce Perspectives — the knowledge-sharing section of the homepage.
 *
 * Left: a minimal editorial introduction. Right: a continuously scrolling wall
 * of NForce One's original, educational social-media posts, built as three
 * independent vertical marquees that drift in alternating directions.
 *
 * The cards are clearly-marked *placeholders* in the house monochrome + single
 * red palette (same honest stand-in approach as the product graphics), drawn in
 * code so there is a single clean seam for real content: give a POST a `image`
 * (path to the real post graphic, ideally 4:5) and PostCard renders that instead
 * of the placeholder. Nothing else changes.
 */

// Real LinkedIn destination for both CTAs. Replace "#" with NForce One's actual
// LinkedIn company URL to make the CTAs live (external-link attributes are then
// applied automatically).
const LINKEDIN_URL = "#";

type CategoryKey = "ai" | "qe" | "se" | "industry";

const CATEGORY_LABEL: Record<CategoryKey, string> = {
  ai: "AI & Emerging Tech",
  qe: "Quality Engineering",
  se: "Software Engineering",
  industry: "Industry Perspectives",
};

type Post = {
  topic: string;
  hook: string;
  category: CategoryKey;
  /** Path to a real post graphic (portrait, ~4:5). When set, it replaces the
   *  placeholder artwork with no other change. */
  image?: string;
};

/* Content data, kept separate from the animation logic. Three columns; adjacent
   columns scroll in opposite directions. Topics map to the brief's categories. */
const COLUMN_A: Post[] = [
  { topic: "Agentic AI", hook: "What actually makes an agent, explained simply.", category: "ai" },
  { topic: "Test Automation", hook: "Where it pays off, and where it quietly doesn't.", category: "qe" },
  { topic: "LLM Applications", hook: "From a prompt to a production feature.", category: "ai" },
  { topic: "Architecture Insights", hook: "Decisions that are expensive to reverse later.", category: "se" },
];

const COLUMN_B: Post[] = [
  { topic: "MCP Servers", hook: "Giving models safe, useful tools to call.", category: "ai" },
  { topic: "Accessibility Testing", hook: "Building for everyone, verified, not assumed.", category: "qe" },
  { topic: "Generative AI", hook: "Beyond the hype: real enterprise use cases.", category: "ai" },
  { topic: "Engineering Practices", hook: "Small habits that keep codebases healthy.", category: "se" },
];

const COLUMN_C: Post[] = [
  { topic: "AI Agents", hook: "Planning, tools and memory, working together.", category: "ai" },
  { topic: "Performance Testing", hook: "Finding the limit before your users do.", category: "qe" },
  { topic: "Software Quality", hook: "Quality as a practice, not a final gate.", category: "qe" },
  { topic: "Emerging Trends", hook: "What's worth your attention this year.", category: "industry" },
];

/* Minimal line-art motifs, one per category, in the house ink + red palette.
   Purely decorative — a restrained visual signature for each placeholder. */
function Motif({ category, ...props }: { category: CategoryKey } & SVGProps<SVGSVGElement>) {
  const common = {
    viewBox: "0 0 120 120",
    fill: "none",
    "aria-hidden": true as const,
    ...props,
  };
  const ink = "#080808";
  const accent = "#930100";
  switch (category) {
    case "ai":
      return (
        <svg {...common}>
          <circle cx="60" cy="24" r="7" stroke={ink} strokeWidth="2.5" />
          <circle cx="26" cy="72" r="7" stroke={ink} strokeWidth="2.5" />
          <circle cx="94" cy="72" r="7" fill={accent} />
          <circle cx="60" cy="98" r="7" stroke={ink} strokeWidth="2.5" />
          <path d="M60 31v60M55 29 31 67M65 29l24 38M31 77l24 18M89 77 65 95" stroke={ink} strokeWidth="2" strokeOpacity="0.5" />
        </svg>
      );
    case "qe":
      return (
        <svg {...common}>
          <rect x="20" y="24" width="80" height="72" rx="8" stroke={ink} strokeWidth="2.5" />
          <path d="M34 44h10M54 44h32M34 60h10M54 60h32M34 76h10M54 76h22" stroke={ink} strokeWidth="2.5" strokeOpacity="0.45" strokeLinecap="round" />
          <path d="M33 42l4 4 6-8" stroke={accent} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M33 58l4 4 6-8" stroke={ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M33 74l4 4 6-8" stroke={ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "se":
      return (
        <svg {...common}>
          <path d="M44 32 20 60l24 28" stroke={ink} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M76 32l24 28-24 28" stroke={ink} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M66 28 54 92" stroke={accent} strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case "industry":
      return (
        <svg {...common}>
          <path d="M22 94h76" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M28 78l20-22 16 14 26-34" stroke={ink} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M78 36h12v12" stroke={accent} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="90" cy="36" r="4" fill={accent} />
        </svg>
      );
  }
}

function PostCard({ post }: { post: Post }) {
  return (
    <article className="group/card relative mb-3 flex aspect-[4/5] w-full flex-col overflow-hidden rounded-2xl bg-white p-4 ring-1 ring-ink/10 shadow-[0_18px_40px_-26px_rgba(8,8,8,0.45)] transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_26px_52px_-24px_rgba(8,8,8,0.55)] sm:mb-4 sm:p-5">
      {post.image ? (
        /* Real post graphic — swaps in with no other change. */
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <>
          {/* Header — house hairline-label device, compact */}
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <AccentMark className="h-2 w-2 shrink-0 text-accent" />
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink/45">
                NForce Perspectives
              </span>
            </span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ink/15" aria-hidden="true" />
          </div>

          {/* Topic — the post's hook, the dominant element, filling the card */}
          <div className="mt-5 flex flex-1 flex-col justify-center">
            <h3 className="text-[clamp(1.3rem,2.1vw,1.85rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-ink">
              {post.topic}
            </h3>
            <p className="mt-2.5 text-[clamp(0.78rem,1vw,0.9rem)] font-medium leading-[1.42] text-ink/55">
              {post.hook}
            </p>
          </div>

          {/* Footer — category label + motif signature, anchored low */}
          <div className="flex items-end justify-between pt-4">
            <span className="max-w-[64%] text-[9px] font-semibold uppercase leading-[1.3] tracking-[0.13em] text-ink/40">
              {CATEGORY_LABEL[post.category]}
            </span>
            <Motif
              category={post.category}
              className="h-12 w-12 shrink-0 opacity-85 transition-opacity duration-300 group-hover/card:opacity-100"
            />
          </div>
        </>
      )}
    </article>
  );
}

function MarqueeColumn({
  posts,
  direction,
  duration,
  className = "",
}: {
  posts: Post[];
  direction: "up" | "down";
  duration: number;
  className?: string;
}) {
  // Two identical copies stacked; translating by one copy loops seamlessly.
  const copy = [...posts, ...posts];
  return (
    <div className={`group/col relative h-full overflow-hidden ${className}`}>
      <div
        className={`${
          direction === "up" ? "animate-marquee-y-up" : "animate-marquee-y-down"
        } will-change-transform group-hover/col:[animation-play-state:paused]`}
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        {copy.map((post, i) => (
          <PostCard key={`${post.topic}-${i}`} post={post} />
        ))}
      </div>
    </div>
  );
}

export default function NForcePerspectives() {
  const isExternal = LINKEDIN_URL.startsWith("http");
  const externalProps = isExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <section
      id="perspectives"
      aria-labelledby="perspectives-heading"
      className="relative z-10 w-full overflow-hidden border-t border-ink/10 bg-paper py-[clamp(5rem,13vh,9rem)]"
    >
      <div className="mx-auto grid max-w-shell grid-cols-1 gap-y-12 px-5 lg:grid-cols-12 lg:items-center lg:gap-x-10 lg:px-10">
        {/* LEFT — editorial introduction (≈42% on desktop) */}
        <div className="lg:col-span-5">
          <Reveal>
            <div className="flex items-center gap-4">
              <AccentMark className="h-3 w-3 shrink-0 text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/50">
                Our knowledge. Our perspective.
              </span>
              <span className="h-px flex-1 bg-ink/10 lg:hidden" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h2
              id="perspectives-heading"
              className="mt-5 text-[clamp(2.1rem,4.4vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-ink"
            >
              NForce <span className="text-accent">Perspectives</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-6 max-w-[42ch] text-[clamp(1.05rem,1.3vw,1.3rem)] font-medium leading-[1.6] text-ink/65">
              Original ideas, technical knowledge, and meaningful insights that
              make technology easier to understand.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={LINKEDIN_URL}
                {...externalProps}
                className="group inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-accent bg-accent px-6 py-3.5 text-[15px] font-bold text-paper transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-600 hover:bg-accent-600"
              >
                Explore Our Insights
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.2}
                />
              </Link>
              <Link
                href={LINKEDIN_URL}
                {...externalProps}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-[15px] font-bold text-ink transition-colors duration-200 hover:border-ink/45 hover:bg-ink/[0.04]"
              >
                <Share2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                Follow Our Social Media
              </Link>
            </div>
          </Reveal>
        </div>

        {/* RIGHT — animated content wall (≈58% on desktop). Marked decorative:
            the cards are sample placeholders and each column is duplicated, so
            the meaning lives in the editorial copy and CTAs above/left. */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <div
            aria-hidden="true"
            className="relative h-[460px] overflow-hidden sm:h-[560px] lg:h-[clamp(600px,72vh,780px)]"
          >
            <div className="grid h-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {/* Column 1 — up, moderate */}
              <MarqueeColumn posts={COLUMN_A} direction="up" duration={28} />
              {/* Column 2 — down, slower */}
              <MarqueeColumn posts={COLUMN_B} direction="down" duration={36} />
              {/* Column 3 — up, different speed (hidden on mobile for a calmer, 2-column wall) */}
              <MarqueeColumn
                posts={COLUMN_C}
                direction="up"
                duration={32}
                className="hidden sm:block"
              />
            </div>

            {/* Edge fades — soften where the endless columns leave the frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-paper to-transparent lg:h-24"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-paper to-transparent lg:h-24"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
