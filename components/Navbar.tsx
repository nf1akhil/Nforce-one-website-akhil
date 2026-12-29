"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // The logo shrinks once the page leaves the top. The effect covers loads that
  // start part-way down (refresh, back navigation, anchor links).
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));
  useEffect(() => setScrolled(window.scrollY > 24), []);

  // Each item owns a route; the active item is the current one. Home ("/") is
  // matched exactly so it lights up only on the landing page, never on the
  // nested routes that all share "/" as a prefix.
  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 w-full">
      <nav className="mx-auto flex h-20 max-w-shell items-center justify-between px-5 lg:px-10">
        {/* Brand lockup — also links to the landing page. The bar stays 5rem tall
            (the hero layout depends on it); only the logo scales on scroll. */}
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-full transition-transform duration-200 hover:-translate-y-0.5"
          aria-label="NForce One, Let's Do IT!, home"
        >
          <Image
            src="/images/logos/round-logo.png"
            alt=""
            width={72}
            height={72}
            quality={95}
            priority
            className={`h-16 w-16 origin-left transition-transform duration-300 ease-out motion-reduce:transition-none lg:h-[72px] lg:w-[72px] ${
              scrolled ? "scale-[0.7]" : "scale-100"
            }`}
          />
        </Link>

        {/* Center links (desktop) — enclosed pill group */}
        <ul className="hidden items-center gap-0.5 rounded-full border border-paper/10 bg-ink/70 px-2.5 py-1 backdrop-blur-xl backdrop-saturate-150 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-extrabold uppercase tracking-[0.09em] transition-colors duration-200 ${
                    active
                      ? "bg-accent text-paper"
                      : "text-paper/70 hover:bg-paper/[0.08] hover:text-paper"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right action + mobile toggle */}
        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="group hidden items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-bold text-paper backdrop-blur-xl backdrop-saturate-150 transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex"
          >
            Talk to an Expert
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={2.2}
            />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-paper/10 bg-graphite lg:hidden"
          >
            <ul className="mx-auto flex max-w-shell flex-col px-5 py-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-paper/10 py-3.5 text-[15px] font-extrabold uppercase tracking-[0.08em] text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-paper px-5 py-3.5 text-[15px] font-bold text-ink"
              >
                Talk to an Expert
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
              </Link>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
