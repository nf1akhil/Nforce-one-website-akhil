"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, MapPin, Check } from "lucide-react";
import { EASE } from "./Reveal";
import { AccentMark } from "./icons";

/* The contact options from the brief (section 11). Selecting one sets the
   enquiry's area of interest, so the left rail and the form stay in sync. */
const INTERESTS = [
  "Discuss a Project",
  "Explore AI Solutions",
  "Improve Quality Engineering",
  "Discuss Telecom Transformation",
  "Explore Our Products",
];

const OFFICES = [
  { city: "Plano", region: "Texas, USA", role: "Client leadership & engineering" },
  { city: "Hyderabad", region: "India", role: "Engineering & delivery scale" },
];

const PHONE_DISPLAY = "1-800-356-8933";
const PHONE_HREF = "tel:+18003568933";

type Errors = { name?: string; email?: string; message?: string };

export default function ContactView() {
  const reduce = useReducedMotion();
  const [interest, setInterest] = useState(INTERESTS[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please tell us your name.";
    if (!email) next.email = "A business email helps us reply.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "That email doesn't look right.";
    if (!message) next.message = "Add a line on what you're trying to solve.";

    setErrors(next);
    if (Object.keys(next).length === 0) setSubmitted(true);
  }

  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="relative w-full overflow-hidden bg-paper">
        <div className="mx-auto w-full max-w-shell px-5 pt-[clamp(3.5rem,9vh,6rem)] pb-[clamp(2rem,5vh,3.5rem)] lg:px-10">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="flex items-center gap-4"
          >
            <AccentMark className="h-3 w-3 shrink-0 text-accent" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
              Contact
            </span>
            <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.08 }}
            className="mt-10 max-w-[18ch] text-[clamp(2.2rem,5.2vw,4.3rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink"
          >
            Tell us what you&apos;re trying to{" "}
            <span className="text-accent">solve</span>.
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.16 }}
            className="mt-6 max-w-[62ch] text-[clamp(1.05rem,1.35vw,1.25rem)] font-medium leading-[1.6] text-ink/65"
          >
            Whether you&apos;re building a new product, modernizing an enterprise
            platform, improving software quality or taking AI into production,
            let&apos;s discuss how NForce One can help.
          </motion.p>
        </div>
      </section>

      {/* ──────────────── Options + form ──────────────── */}
      <section
        aria-labelledby="contact-heading"
        className="relative w-full bg-paper pb-[clamp(4.5rem,11vh,7.5rem)]"
      >
        <h2 id="contact-heading" className="sr-only">
          Get in touch
        </h2>
        <div className="mx-auto grid w-full max-w-shell gap-x-14 gap-y-12 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:px-10">
          {/* Left rail — discussion options + direct contact */}
          <div className="flex flex-col gap-10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/40">
                What do you want to discuss?
              </p>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {INTERESTS.map((item) => {
                  const active = item === interest;
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => setInterest(item)}
                        aria-pressed={active}
                        className={`rounded-full border px-4 py-2 text-[13.5px] font-semibold tracking-[-0.005em] transition-colors duration-200 ${
                          active
                            ? "border-ink bg-ink text-paper"
                            : "border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink"
                        }`}
                      >
                        {item}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="border-t border-ink/12 pt-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/40">
                Talk to us directly
              </p>
              <a
                href={PHONE_HREF}
                className="group mt-4 inline-flex items-center gap-3 text-[clamp(1.3rem,2.2vw,1.9rem)] font-extrabold tracking-[-0.025em] text-ink"
              >
                <Phone className="h-5 w-5 text-accent" strokeWidth={2.1} aria-hidden="true" />
                <span className="border-b-2 border-transparent transition-colors duration-200 group-hover:border-accent">
                  {PHONE_DISPLAY}
                </span>
              </a>
            </div>

            <div className="border-t border-ink/12 pt-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/40">
                Offices
              </p>
              <ul className="mt-5 flex flex-col gap-5">
                {OFFICES.map((o) => (
                  <li key={o.city} className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.9} aria-hidden="true" />
                    <div>
                      <p className="text-[15px] font-bold tracking-[-0.01em] text-ink">
                        {o.city}, <span className="text-ink/55">{o.region}</span>
                      </p>
                      <p className="mt-0.5 text-[13.5px] font-medium text-ink/55">{o.role}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right — the short form */}
          <div className="rounded-3xl border border-ink/12 bg-ink/[0.015] p-6 sm:p-9">
            {submitted ? (
              <div className="flex min-h-[20rem] flex-col items-start justify-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-paper">
                  <Check className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
                </div>
                <h3 className="text-[clamp(1.4rem,2vw,1.9rem)] font-extrabold tracking-[-0.025em] text-ink">
                  Almost there.
                </h3>
                <p className="max-w-[46ch] text-[15px] font-medium leading-[1.6] text-ink/70">
                  This form isn&apos;t connected to a live inbox yet, so your
                  message hasn&apos;t been sent. Please call{" "}
                  <a href={PHONE_HREF} className="font-bold text-ink underline decoration-accent decoration-2 underline-offset-2">
                    {PHONE_DISPLAY}
                  </a>{" "}
                  and we&apos;ll pick it up right away — direct form delivery is
                  being wired up now.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 rounded-full border border-ink/20 px-6 py-3 text-[14px] font-bold text-ink transition-colors duration-200 hover:border-ink/55 hover:bg-ink/[0.04]"
                >
                  Back to the form
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
                <Field
                  id="name"
                  name="name"
                  label="Name"
                  autoComplete="name"
                  error={errors.name}
                />
                <Field
                  id="email"
                  name="email"
                  type="email"
                  label="Business email"
                  autoComplete="email"
                  error={errors.email}
                />
                <Field
                  id="company"
                  name="company"
                  label="Company"
                  autoComplete="organization"
                  optional
                />

                <div className="flex flex-col gap-2">
                  <label htmlFor="interest" className="text-[13px] font-bold tracking-[-0.005em] text-ink">
                    Area of interest
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="h-12 rounded-xl border border-ink/15 bg-paper px-4 text-[15px] font-medium text-ink outline-none transition-colors duration-200 focus-visible:border-ink/60 focus-visible:ring-2 focus-visible:ring-accent/40"
                  >
                    {INTERESTS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-[13px] font-bold tracking-[-0.005em] text-ink">
                    What are you trying to solve?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={`resize-y rounded-xl border bg-paper px-4 py-3 text-[15px] font-medium text-ink outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-accent/40 ${
                      errors.message ? "border-accent/60" : "border-ink/15 focus-visible:border-ink/60"
                    }`}
                  />
                  {errors.message && (
                    <p id="message-error" className="text-[13px] font-semibold text-accent-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="group mt-1 inline-flex items-center justify-center gap-2 self-start rounded-full bg-ink px-8 py-4 text-[15px] font-bold text-paper transition-transform duration-200 hover:-translate-y-0.5"
                >
                  Send Message
                </button>
                <p className="text-[12.5px] font-medium leading-[1.5] text-ink/45">
                  We&apos;ll only use your details to reply. No lengthy forms,
                  no spam.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  error,
  optional,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  error?: string;
  optional?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[13px] font-bold tracking-[-0.005em] text-ink">
        {label}
        {optional && <span className="ml-1.5 font-medium text-ink/40">(optional)</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`h-12 rounded-xl border bg-paper px-4 text-[15px] font-medium text-ink outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-accent/40 ${
          error ? "border-accent/60" : "border-ink/15 focus-visible:border-ink/60"
        }`}
      />
      {error && (
        <p id={`${id}-error`} className="text-[13px] font-semibold text-accent-600">
          {error}
        </p>
      )}
    </div>
  );
}
