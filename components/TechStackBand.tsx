import TechOrbit from "./TechOrbit";

/** Tech statement shown with the logo orbit. */
const TECH_STATEMENT = {
  heading: ["Powered by ", "cutting-edge tech."] as const,
  body: "We build, test and evaluate with today's leading AI models, cloud platforms and automation\u00a0tools.",
} as const;

export function TechStatement() {
  return (
    <>
      <h3 className="text-balance text-[clamp(1.25rem,1.9vw,1.85rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink max-xl:text-[clamp(1.6rem,4vw,2.3rem)]">
        {TECH_STATEMENT.heading[0]}
        <span className="text-accent">{TECH_STATEMENT.heading[1]}</span>
      </h3>
      <p className="mt-3 text-[clamp(0.95rem,1.05vw,1.05rem)] font-medium leading-[1.6] text-ink/70">
        {TECH_STATEMENT.body}
      </p>
    </>
  );
}

/**
 * Phone and tablet version of the tech orbit. The pinned "Our evolution" scene
 * has no room for the ring below xl, so it gets its own band right after it:
 * the logos arc over the top and the statement sits underneath.
 */
export default function TechStackBand() {
  return (
    <section
      aria-label="Our tech stack"
      className="relative z-[20] w-full overflow-hidden bg-paper xl:hidden"
    >
      <TechOrbit variant="top" className="pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[25rem] px-5 pb-16 pt-[185px] text-center">
        <TechStatement />
      </div>
    </section>
  );
}
