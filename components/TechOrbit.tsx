import type { CSSProperties } from "react";
import Image from "next/image";

type Tech = {
  name: string;
  /** File in public/images/tech (official brand mark, SVG). */
  logo: string;
};

/**
 * The stack we work with. Ordered AI model → cloud → testing →
 * AI evals/API → agents/vector DB, repeating, so the visible half of the ring always
 * shows a mix of all five. LangSmith and LangGraph share a near-identical mark, so
 * they sit exactly opposite each other (10 apart of 20). Keep them that way.
 */
const TECH: Tech[] = [
  { name: "OpenAI", logo: "openai" },
  { name: "AWS", logo: "aws" },
  { name: "Selenium", logo: "selenium" },
  { name: "LangSmith", logo: "langsmith" },
  { name: "Weaviate", logo: "weaviate" },
  { name: "Claude", logo: "claude" },
  { name: "Azure", logo: "azure" },
  { name: "Playwright", logo: "playwright" },
  { name: "Postman", logo: "postman" },
  { name: "Pinecone", logo: "pinecone" },
  { name: "Gemini", logo: "gemini" },
  { name: "Google Cloud", logo: "google-cloud" },
  { name: "Cypress", logo: "cypress" },
  { name: "LangGraph", logo: "langgraph" },
  { name: "Langfuse", logo: "langfuse" },
  { name: "Llama", logo: "meta" },
  { name: "Kubernetes", logo: "kubernetes" },
  { name: "Appium", logo: "appium" },
  { name: "Swagger", logo: "swagger" },
  { name: "Qdrant", logo: "qdrant" },
];

/** One full revolution, seconds. Gentler on phones, where the arc fills the screen. */
const DURATION = { side: 72, top: 120 } as const;

/**
 * TechOrbit: our technology stack riding a circular path. Logos are spaced evenly
 * around the WHOLE ring, but only the LEFT HALF is shown: the circle's centre sits
 * on the right edge of this box, so the right half is clipped away.
 *
 * Each logo slides along the circle in one CSS transform (.tech-orbit-item in
 * globals.css) that never tilts it, so the browser can run it off the main thread.
 * Do not go back to a JS-driven spinning ring with counter-rotated logos: the two
 * rotations drift apart on slow frames and the logos visibly shake on phones.
 * Under prefers-reduced-motion the logos simply stay at their starting angles.
 */
type TechOrbitProps = {
  className?: string;
  /** "side": left half of the ring, sized by height. "top": arc over the top, sized by width. */
  variant?: "side" | "top";
};

const BOX = {
  side: "relative aspect-[49/100] shrink-0",
  top: "",
} as const;

const WORLD = {
  side: "right-0 top-1/2 h-[112%] -translate-y-1/2 translate-x-1/2",
  // The ring starts 12% down the world, so pull it up to leave the logos 56px from the top.
  top: "left-1/2 top-[calc(56px-0.12*max(780px,150vw))] w-[max(780px,150vw)] -translate-x-1/2",
} as const;

export default function TechOrbit({ className = "", variant = "side" }: TechOrbitProps) {
  const n = TECH.length;
  const duration = DURATION[variant];

  return (
    <div
      className={`overflow-hidden ${BOX[variant]} ${className}`}
      role="img"
      aria-label={`Technologies we work with: ${TECH.map((t) => t.name).join(", ")}`}
    >
      {/* Full-circle 'world' whose centre sits on the right edge of the box, so
          only the left half is visible; the rest is clipped by overflow-hidden.
          It is a size container: logos and labels use cqw so neighbours keep clear
          of each other however small the ring gets. Sized from the box height. */}
      <div className={`absolute aspect-square [container-type:inline-size] ${WORLD[variant]}`}>
        {TECH.map((t, i) => (
          <div
            key={t.name}
            className="tech-orbit-item absolute left-1/2 top-1/2"
            style={
              {
                "--orbit-angle": `${(360 / n) * i}deg`,
                "--orbit-duration": `${duration}s`,
                // A negative delay starts each logo at its own place on the ring.
                "--orbit-delay": `${(-duration * i) / n}s`,
              } as CSSProperties
            }
          >
            <div className="absolute flex w-[112px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[0.8cqw] text-center">
              <Image
                src={`/images/tech/${t.logo}.svg`}
                alt=""
                width={56}
                height={56}
                // The hidden half is clipped, so lazy logos would pop in as they rotate round.
                loading="eager"
                className="h-[min(5.6cqw,60px)] w-[min(5.6cqw,60px)] object-contain"
              />
              <span className="whitespace-nowrap text-[clamp(10px,1.3cqw,13px)] font-bold leading-none tracking-[-0.01em] text-ink/70">
                {t.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
