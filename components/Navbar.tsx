"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Capabilities", href: "#capabilities", hasMenu: true, active: false },
  { label: "Telecom", href: "#telecom", hasMenu: false, active: false },
  { label: "About", href: "#about", hasMenu: false, active: false },
  { label: "Careers", href: "#careers", hasMenu: false, active: false },
  { label: "Contact", href: "#contact", hasMenu: false, active: false },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  // Scroll-spy: the nav reflects the section in view. Hero (#top) selects nothing.
  const [activeHref, setActiveHref] = useState<string>("");

  useEffect(() => {
    const ids = ["top", ...NAV_ITEMS.map((i) => i.href.slice(1))];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          setActiveHref(id === "top" ? "" : `#${id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-paper/10 bg-ink shadow-lg shadow-ink/20">
      <nav className="mx-auto flex h-16 max-w-shell items-center justify-between px-5 lg:px-10">
        {/* Brand lockup */}
        <a
          href="#top"
          className="flex items-center pl-2 transition-transform duration-200 hover:-translate-y-0.5 lg:pl-4"
          aria-label="NForce One — Let's Do IT!, home"
        >
          <Image
            src="/images/NFroce-logo-2048x1466-Picsart-BackgroundRemover.jpg"
            alt=""
            width={2048}
            height={1466}
            priority
            className="h-11 w-auto mix-blend-screen"
          />
        </a>

        {/* Center links (desktop) */}
        <ul className="hidden items-center gap-0 lg:flex">
          {NAV_ITEMS.map((item, i) => {
            const active = item.href === activeHref;
            return (
            <li key={item.label} className="flex items-center">
              {i > 0 && (
                <span className="mx-5 h-3.5 w-px bg-paper/20" aria-hidden="true" />
              )}
              <a
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-extrabold uppercase tracking-[0.1em] transition-colors ${
                  active ? "bg-accent text-paper" : "text-paper/70 hover:text-accent"
                }`}
              >
                {item.label}
                {item.hasMenu && (
                  <ChevronDown
                    className="h-4 w-4 text-paper/50 transition-transform duration-200 group-hover:translate-y-0.5"
                    strokeWidth={2.4}
                  />
                )}
              </a>
            </li>
            );
          })}
        </ul>

        {/* Right action + mobile toggle */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="group hidden items-center gap-2 rounded-full bg-paper px-5 py-3 text-[14px] font-bold text-ink transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex"
          >
            Talk to an Expert
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={2.2}
            />
          </a>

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
            className="overflow-hidden border-t border-paper/10 bg-ink lg:hidden"
          >
            <ul className="mx-auto flex max-w-shell flex-col px-5 py-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-paper/10 py-3.5 text-[15px] font-extrabold uppercase tracking-[0.08em] text-paper"
                  >
                    {item.label}
                    {item.hasMenu && (
                      <ChevronDown className="h-4 w-4 text-paper/50" />
                    )}
                  </a>
                </li>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-paper px-5 py-3.5 text-[15px] font-bold text-ink"
              >
                Talk to an Expert
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
              </a>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
