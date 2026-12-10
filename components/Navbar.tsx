"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Capabilities", href: "/capabilities", hasMenu: true },
  { label: "About", href: "/about", hasMenu: false },
  { label: "Careers", href: "/careers", hasMenu: false },
  { label: "Contact", href: "/contact", hasMenu: false },
  { label: "Telecom", href: "/telecom", hasMenu: false },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Each item owns a dedicated page; the active item is the current route.
  // The home landing page is intentionally not represented in the nav.
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-paper/10 bg-graphite shadow-lg shadow-ink/20">
      <nav className="mx-auto flex h-16 max-w-shell items-center justify-between px-5 lg:px-10">
        {/* Brand lockup — the only path back to the landing page */}
        <Link
          href="/"
          className="flex items-center pl-2 transition-transform duration-200 hover:-translate-y-0.5 lg:pl-4"
          aria-label="NForce One — Let's Do IT!, home"
        >
          <Image
            src="/images/NForce-logo-transparent.png"
            alt=""
            width={2048}
            height={1466}
            priority
            className="h-11 w-auto"
          />
        </Link>

        {/* Center links (desktop) — enclosed pill group */}
        <ul className="hidden items-center gap-0.5 rounded-full border border-paper/10 bg-ink/30 p-1 lg:flex">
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
                  {item.hasMenu && (
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5 ${
                        active ? "text-paper/80" : "text-paper/45"
                      }`}
                      strokeWidth={2.4}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right action + mobile toggle */}
        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="group hidden items-center gap-2 rounded-full bg-paper px-5 py-3 text-[14px] font-bold text-ink transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex"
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/20 text-paper lg:hidden"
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
                    {item.hasMenu && (
                      <ChevronDown className="h-4 w-4 text-paper/50" />
                    )}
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
