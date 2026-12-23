"use client";

import Reveal from "./Reveal";
import { AccentMark } from "./icons";

type Client = {
  name: string;
  /** Path to a real logo (ideally an SVG or transparent PNG). When set, it
   *  replaces the wordmark placeholder with no other change. Drop files into
   *  public/images/client-logos/ and point here. */
  image?: string;
};

/**
 * WorkingWith — the "We are working with" client strip, placed right after the
 * Our Evolution scene. Real client logos aren't supplied yet, so each client is
 * shown as an honest house-style wordmark (same stand-in approach as the product
 * graphics and testimonials). Give a client an `image` and LogoCard renders that
 * instead — nothing else changes.
 */
const CLIENTS: Client[] = [
  { name: "Fidium", image: "/images/client-logos/fidium-logo.svg" },
  { name: "Metronet", image: "/images/client-logos/metronet-logo-transparent.svg" },
  { name: "Modozo", image: "/images/client-logos/modozo-logo.svg" },
  { name: "ked's", image: "/images/client-logos/keds-ice-cream-logo.png" },
];

function LogoCard({ client }: { client: Client }) {
  return (
    <div className="group flex h-[clamp(96px,11vw,132px)] items-center justify-center rounded-2xl border border-ink/10 bg-white px-6 shadow-[0_1px_2px_rgba(8,8,8,0.04),0_12px_30px_-18px_rgba(8,8,8,0.14)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-22px_rgba(8,8,8,0.28)]">
      {client.image ? (
        /* Real logo — swaps in with no other change. */
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={client.image}
          alt={client.name}
          loading="lazy"
          className="max-h-[52px] w-auto max-w-full object-contain"
        />
      ) : (
        <span className="flex items-center gap-2 text-[clamp(1.15rem,1.9vw,1.6rem)] font-extrabold tracking-[-0.03em] text-ink/70 transition-colors duration-300 group-hover:text-ink">
          <AccentMark className="h-2.5 w-2.5 shrink-0 text-ink/25 transition-colors duration-300 group-hover:text-accent" />
          {client.name}
        </span>
      )}
    </div>
  );
}

export default function WorkingWith() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="relative z-10 w-full border-t border-ink/10 bg-paper py-[clamp(4.5rem,11vh,7.5rem)]"
    >
      <div className="mx-auto max-w-shell px-5 lg:px-10">
        {/* Section marker */}
        <Reveal>
          <div className="flex items-center gap-4">
            <AccentMark className="h-3 w-3 shrink-0 text-accent" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
              Clients
            </span>
            <span className="h-px flex-1 bg-ink/10" aria-hidden="true" />
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2
            id="clients-heading"
            className="mt-6 max-w-[40rem] text-[clamp(1.8rem,3.4vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
          >
            We are <span className="text-accent">working with</span>.
          </h2>
        </Reveal>

        {/* Logo grid */}
        <Reveal delay={0.12}>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:mt-14 lg:grid-cols-4">
            {CLIENTS.map((client) => (
              <LogoCard key={client.name} client={client} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
