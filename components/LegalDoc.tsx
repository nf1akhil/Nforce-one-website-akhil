import Link from "next/link";
import { AccentMark } from "./icons";

/**
 * LegalDoc — a single, readable renderer for the site's legal pages (Terms &
 * Conditions, Privacy Policy). Both pages share the same shape — a title, a
 * "last updated" line and a list of numbered sections — so the content lives as
 * plain data in each route and this component owns the layout and styling.
 */

export type LegalItem = {
  /** Optional bold lead-in (e.g. "Eligibility"). */
  term?: string;
  text: string;
  /** Optional nested bullet list (e.g. prohibited activities). */
  bullets?: string[];
};

export type LegalSection = {
  heading: string;
  /** Standalone paragraphs for a text-only section. */
  body?: string[];
  /** Lead-in paragraph shown before `items`. */
  intro?: string;
  items?: LegalItem[];
  /** Optional call-to-action link rendered after the section body. */
  link?: { text: string; href: string };
};

const para =
  "text-[15px] font-medium leading-[1.75] text-ink/70 sm:text-[16px]";

export default function LegalDoc({
  title,
  updated,
  sections,
  closing,
}: {
  title: string;
  updated: string;
  sections: LegalSection[];
  closing?: string;
}) {
  return (
    <section className="relative z-10 bg-paper">
      <div className="mx-auto max-w-3xl px-5 pb-[clamp(4rem,10vh,7rem)] pt-[clamp(3rem,7vh,5rem)] lg:px-10">
        {/* Header */}
        <div className="flex items-center gap-3">
          <AccentMark className="h-3 w-3 shrink-0 text-accent" />
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/50">
            Legal
          </span>
        </div>
        <h1 className="mt-5 text-[clamp(2rem,4.4vw,3.2rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-ink">
          {title}
        </h1>
        <p className="mt-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-ink/45">
          Last updated: {updated}
        </p>

        <div className="mt-12 h-px w-full bg-ink/10" />

        {/* Sections */}
        <div className="mt-12 flex flex-col gap-11">
          {sections.map((section, i) => (
            <section key={section.heading} className="scroll-mt-24">
              <h2 className="text-[clamp(1.2rem,2.2vw,1.55rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-ink">
                <span className="text-accent">{i + 1}.</span> {section.heading}
              </h2>

              <div className="mt-4 flex flex-col gap-4">
                {section.body?.map((p, j) => (
                  <p key={j} className={para}>
                    {p}
                  </p>
                ))}

                {section.intro ? <p className={para}>{section.intro}</p> : null}

                {section.items ? (
                  <ul className="flex flex-col gap-4">
                    {section.items.map((item, k) => (
                      <li key={k} className={para}>
                        {item.term ? (
                          <span className="font-bold text-ink">
                            {item.term}:
                          </span>
                        ) : null}{" "}
                        {item.text}
                        {item.bullets ? (
                          <ul className="mt-3 flex list-disc flex-col gap-2 pl-6 marker:text-accent/60">
                            {item.bullets.map((b, m) => (
                              <li key={m} className={para}>
                                {b}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                ) : null}

                {section.link ? (
                  <Link
                    href={section.link.href}
                    className="group mt-1 inline-flex w-fit items-center gap-2 rounded-full bg-black px-5 py-3 text-[14px] font-bold text-paper transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    {section.link.text}
                  </Link>
                ) : null}
              </div>
            </section>
          ))}
        </div>

        {closing ? (
          <>
            <div className="mt-12 h-px w-full bg-ink/10" />
            <p className={`mt-8 ${para} text-ink/60`}>{closing}</p>
          </>
        ) : null}
      </div>
    </section>
  );
}
