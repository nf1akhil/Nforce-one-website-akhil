import { ShieldCheck, ArrowUpRight } from "lucide-react";

type Tone = "light" | "dark";

/**
 * ComplianceBadge — in-house SOC 2 Type I trust mark, styled as a compact
 * single-line pill (shield · label · arrow), per the supplied reference.
 *
 * Deliberately NOT the official AICPA SOC seal (which has usage restrictions and
 * is meant to be shown only alongside an issued report / verification link). The
 * trailing arrow is decorative for now; give the badge an `href` once a trust /
 * verification page exists and it becomes a real link to it.
 *
 * Two tones so it reads correctly on both the paper (light) and ink (dark)
 * grounds used across the site.
 */
export default function ComplianceBadge({
  tone = "light",
  href,
  className = "",
}: {
  tone?: Tone;
  href?: string;
  className?: string;
}) {
  const isDark = tone === "dark";

  const classes = [
    "group inline-flex items-center gap-2 rounded-full border py-2 pl-3.5 pr-3 text-[14px] font-semibold tracking-[-0.01em] transition-colors duration-200",
    isDark
      ? "border-paper/20 bg-paper/[0.05] text-paper hover:border-paper/35"
      : "border-ink/15 bg-white text-ink shadow-[0_1px_2px_rgba(8,8,8,0.05),0_8px_20px_-14px_rgba(8,8,8,0.25)] hover:border-ink/25",
    className,
  ].join(" ");

  const iconTone = isDark ? "text-paper/80" : "text-ink/70";
  const arrowTone = isDark ? "text-paper/45" : "text-ink/40";

  const inner = (
    <>
      <ShieldCheck
        className={`h-[18px] w-[18px] shrink-0 ${iconTone}`}
        strokeWidth={2}
        aria-hidden="true"
      />
      <span>SOC 2 Compliant</span>
      <ArrowUpRight
        className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-px group-hover:-translate-y-px ${arrowTone}`}
        strokeWidth={2}
        aria-hidden="true"
      />
    </>
  );

  const label = "SOC 2 Compliant — Information Security";

  if (href) {
    const isExternal = href.startsWith("http");
    return (
      <a
        href={href}
        aria-label={label}
        title={label}
        className={classes}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <span role="img" aria-label={label} title={label} className={classes}>
      {inner}
    </span>
  );
}
