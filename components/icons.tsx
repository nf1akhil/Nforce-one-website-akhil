import type { SVGProps } from "react";

/** Diamond accent mark used across the hero and section bullets as a signature mark. */
export function AccentMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 2 22 12 12 22 2 12Z" />
    </svg>
  );
}

/** NF1 wordmark lockup (recreated from brand, legible on light ground). */
export function NF1Mark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`select-none font-extrabold italic leading-none tracking-[-0.04em] ${className}`}
      aria-hidden="true"
    >
      <span className="text-ink">NF</span>
      <span className="text-accent">1</span>
    </span>
  );
}
