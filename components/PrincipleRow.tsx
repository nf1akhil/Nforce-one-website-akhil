"use client";

import Reveal from "./Reveal";

/** One differentiator: a heading, a line of copy, and an oversized number whose
 *  glyphs are filled with a real NForce One team photograph. */
export type Principle = {
  title: string;
  body: string;
  /** Local team photo path under /public. */
  image: string;
  /** background-position that keeps faces visible inside the number shape. */
  focus: string;
};

/**
 * A single row of the "What we stand for" section. Rows alternate: even indexes
 * put the copy on the left and the number on the right; odd indexes flip it.
 * The number is decorative (aria-hidden) — the heading carries the meaning — and
 * falls back to solid ink where background-clip:text is unsupported.
 */
export default function PrincipleRow({
  principle,
  index,
}: {
  principle: Principle;
  index: number;
}) {
  const number = String(index + 1).padStart(2, "0");
  const contentLeft = index % 2 === 0;

  return (
    <Reveal delay={0.04 * index} className="border-b border-ink/12">
      <div className="grid items-center gap-x-10 gap-y-7 py-[clamp(2.75rem,6.5vh,4.75rem)] md:grid-cols-2 md:gap-x-12 lg:gap-x-16">
        {/* Number first in the DOM so mobile stacks it above the copy. */}
        <div
          className={`flex justify-start ${
            contentLeft ? "md:order-2 md:justify-end" : "md:order-1 md:justify-start"
          }`}
        >
          <span
            aria-hidden="true"
            className="num-photo select-none font-extrabold leading-none tracking-[-0.06em] text-[clamp(6.5rem,17vw,15rem)]"
            style={{
              backgroundImage: `url("${principle.image}")`,
              backgroundPosition: principle.focus,
            }}
          >
            {number}
          </span>
        </div>

        {/* Copy. */}
        <div
          className={`min-w-0 ${
            contentLeft ? "md:order-1 md:text-left" : "md:order-2 md:text-right"
          }`}
        >
          <h3 className="text-[clamp(1.35rem,2.2vw,1.95rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">
            {principle.title}
          </h3>
          <span
            className={`mt-4 block h-[3px] w-12 rounded-full bg-accent ${
              contentLeft ? "" : "md:ml-auto"
            }`}
            aria-hidden="true"
          />
          <p
            className={`mt-5 max-w-[48ch] text-[clamp(1rem,1.15vw,1.1rem)] font-medium leading-[1.6] text-ink/65 ${
              contentLeft ? "" : "md:ml-auto"
            }`}
          >
            {principle.body}
          </p>
        </div>
      </div>
    </Reveal>
  );
}
