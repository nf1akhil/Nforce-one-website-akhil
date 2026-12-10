import Image from "next/image";
import Link from "next/link";

type FooterLink = { label: string; href: string };

const CAPABILITY_LINKS: FooterLink[] = [
  { label: "AI & Agentic Solutions", href: "/capabilities#ai-agentic-solutions" },
  { label: "Quality Engineering & AI Assurance", href: "/capabilities#quality-engineering-ai-assurance" },
  { label: "Digital Engineering", href: "/capabilities#digital-engineering" },
  { label: "Data, Cloud & Enterprise Platforms", href: "/capabilities#data-cloud-enterprise-platforms" },
];

const COMPANY_LINKS: FooterLink[] = [
  { label: "Capabilities", href: "/capabilities" },
  { label: "Telecom", href: "/telecom" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const LOCATIONS = [
  { city: "Plano, Texas", note: "Client leadership & engineering" },
  { city: "Hyderabad, India", note: "Engineering & delivery scale" },
];

function FooterColumn({ heading, links }: { heading: string; links: FooterLink[] }) {
  return (
    <div>
      <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-paper/45">
        {heading}
      </h3>
      <ul className="mt-5 flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-[14px] font-semibold leading-snug text-paper/70 transition-colors duration-200 hover:text-paper"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto w-full max-w-shell px-5 py-[clamp(3.5rem,8vh,5.5rem)] lg:px-10">
        <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Image
              src="/images/NForce-logo-transparent.png"
              alt="NForce One"
              width={2048}
              height={1466}
              className="h-11 w-auto"
            />
            <p className="mt-5 text-[14px] font-medium leading-[1.6] text-paper/60">
              We build, test and modernize AI-powered applications, digital
              platforms and enterprise systems — with Quality Engineering at the
              core.
            </p>
          </div>

          <FooterColumn heading="Capabilities" links={CAPABILITY_LINKS} />
          <FooterColumn heading="Company" links={COMPANY_LINKS} />

          {/* Contact */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-paper/45">
              Contact
            </h3>
            <ul className="mt-5 flex flex-col gap-5">
              {LOCATIONS.map((loc) => (
                <li key={loc.city}>
                  <p className="text-[14px] font-bold leading-snug text-paper">
                    {loc.city}
                  </p>
                  <p className="mt-1 text-[13px] font-medium leading-snug text-paper/55">
                    {loc.note}
                  </p>
                </li>
              ))}
              <li>
                <a
                  href="tel:1-800-356-8933"
                  className="text-[15px] font-bold tabular-nums tracking-[0.01em] text-paper transition-colors duration-200 hover:text-accent"
                >
                  1-800-356-8933
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-paper/10">
        <div className="mx-auto flex w-full max-w-shell flex-col gap-3 px-5 py-6 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <p className="text-[13px] font-medium text-paper/50">
            © 2026 NForce One. All rights reserved.
          </p>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-paper/45">
            AI · Quality Engineering · Digital Transformation
          </p>
        </div>
      </div>
    </footer>
  );
}
