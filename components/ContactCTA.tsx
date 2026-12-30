import Link from "next/link";
import { ArrowRight } from "lucide-react";

type SecondaryLink = { label: string; href: string };

type ContactCTAProps = {
  secondary?: SecondaryLink;
};

/**
 * Closing call-to-action band, reused across section pages. Primary action is
 * always "Talk to Our Team"; an optional secondary link is passed per page.
 */
export default function ContactCTA({ secondary }: ContactCTAProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-cta-heading"
      className="border-t border-ink/15 bg-paper"
    >
      <div className="mx-auto flex w-full max-w-shell flex-col items-center px-5 py-[clamp(4rem,11vh,7.5rem)] text-center lg:px-10">
        <h2
          id="contact-cta-heading"
          className="max-w-[20ch] text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.0] tracking-[-0.035em] text-ink"
        >
          Have a technology challenge?{" "}
          <span className="text-accent">Let&rsquo;s solve it.</span>
        </h2>
        <p className="mt-6 max-w-[58ch] text-[clamp(1.05rem,1.3vw,1.25rem)] font-medium leading-[1.6] text-ink/65">
          Building a new product, modernizing a platform, improving software
          quality or taking AI into production, tell us what you&rsquo;re trying
          to solve.
        </p>
        <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <Link
            href="/contact"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-accent bg-accent px-6 py-3.5 text-[15px] font-bold text-paper transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-600 hover:bg-accent-600 sm:w-auto"
          >
            Talk to Our Team
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={2.2}
            />
          </Link>
          {secondary && (
            <Link
              href={secondary.href}
              className="inline-flex w-full items-center justify-center rounded-full border border-ink/20 px-6 py-3.5 text-[15px] font-bold text-ink transition-colors duration-200 hover:border-ink/45 hover:bg-ink/[0.04] sm:w-auto"
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
