import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Youtube, Linkedin, type LucideIcon } from "lucide-react";

type FooterLink = { label: string; href: string };

type SocialLink = { label: string; href: string; icon: LucideIcon };

// Social profiles (external-link attributes are applied automatically).
const SOCIAL_LINKS: SocialLink[] = [
  { label: "Facebook", href: "https://www.facebook.com/p/NForce-One-61595726082826/", icon: Facebook },
  { label: "Instagram", href: "https://www.instagram.com/nforce_one/", icon: Instagram },
  { label: "YouTube", href: "https://www.youtube.com/@socialmedia_NForceOne", icon: Youtube },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/nforceone/", icon: Linkedin },
];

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
  {
    city: "Hyderabad, India",
    address: "4th Floor, Sanali Spazio, Inorbit Mall Rd, Madhapur, Hyderabad, Telangana, 500081, India",
    email: "contact@nforceone.com",
    phoneDisplay: "+91 9346934833",
    phoneHref: "tel:+919346934833",
  },
  {
    city: "Plano, Texas, USA",
    address: "5700 Tennyson Parkway, Suite 300, Plano, Texas, 75024",
    email: "contact@nforceone.com",
    phoneDisplay: "+1 (972) 499-6667",
    phoneHref: "tel:+19724996667",
  },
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
              src="/images/logos/round-logo.png"
              alt="NForce One"
              width={112}
              height={112}
              quality={95}
              className="h-28 w-28"
            />
            <p className="mt-5 text-[14px] font-medium leading-[1.6] text-paper/60">
              We build, test and modernize AI-powered applications, digital
              platforms and enterprise systems, with Quality Engineering at the
              core.
            </p>

            {/* Social profiles */}
            <ul className="mt-7 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                const isExternal = social.href.startsWith("http");
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      aria-label={social.label}
                      {...(isExternal
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-paper/15 text-paper/70 transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-paper"
                    >
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <FooterColumn heading="Capabilities" links={CAPABILITY_LINKS} />
          <FooterColumn heading="Company" links={COMPANY_LINKS} />

          {/* Contact */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-paper/45">
              Contact
            </h3>
            <ul className="mt-5 flex flex-col gap-6">
              {LOCATIONS.map((loc) => (
                <li key={loc.city}>
                  <p className="text-[14px] font-bold leading-snug text-paper">
                    {loc.city}
                  </p>
                  <p className="mt-1.5 text-[13px] font-medium leading-[1.5] text-paper/55">
                    {loc.address}
                  </p>
                  <a
                    href={`mailto:${loc.email}`}
                    className="mt-2 block text-[13px] font-semibold text-paper/70 transition-colors duration-200 hover:text-paper"
                  >
                    {loc.email}
                  </a>
                  <a
                    href={loc.phoneHref}
                    className="mt-0.5 block text-[13px] font-bold tabular-nums tracking-[0.01em] text-paper/70 transition-colors duration-200 hover:text-accent"
                  >
                    {loc.phoneDisplay}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-paper/10">
        <div className="mx-auto flex w-full max-w-shell flex-col gap-4 px-5 py-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="flex flex-col gap-x-5 gap-y-2 sm:flex-row sm:items-center">
            <p className="text-[13px] font-medium text-paper/50">
              © 2026 NForce One. All rights reserved.
            </p>
            <span
              className="hidden h-3 w-px bg-paper/20 sm:inline-block"
              aria-hidden="true"
            />
            <nav className="flex items-center gap-5">
              <Link
                href="/terms"
                className="text-[13px] font-semibold text-paper/50 transition-colors duration-200 hover:text-paper"
              >
                Terms &amp; Conditions
              </Link>
              <Link
                href="/privacy"
                className="text-[13px] font-semibold text-paper/50 transition-colors duration-200 hover:text-paper"
              >
                Privacy Policy
              </Link>
            </nav>
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-paper/45">
            AI · Quality Engineering · Digital Transformation
          </p>
        </div>
      </div>
    </footer>
  );
}
