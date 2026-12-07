import type { SVGProps } from "react";

/** Four-point sparkle / star used across the hero as a signature mark. */
export function Sparkle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 0.5c0.9 6.1 4.5 9.7 10.5 10.6v1.8C16.5 13.8 12.9 17.4 12 23.5c-0.9-6.1-4.5-9.7-10.5-10.6v-1.8C7.5 10.2 11.1 6.6 12 0.5Z" />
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
