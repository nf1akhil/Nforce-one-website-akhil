"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, MapPin, Check, ArrowRight } from "lucide-react";
import { EASE } from "./Reveal";
import { AccentMark } from "./icons";

/* The contact options from the brief (section 11). Picking one sets the
   enquiry's area of interest; the value rides to submission via a hidden
   input, so the pill row is the selector — no redundant <select>. */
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

  const rise = (delay: number, y = 18) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, ease: EASE, delay },
        };

  return (
    <section
      aria-labelledby="contact-heading"
      className="relative w-full bg-paper"
    >
      <div className="mx-auto grid w-full max-w-shell items-start gap-x-16 gap-y-14 px-5 pt-[clamp(3.25rem,8vh,5.5rem)] pb-[clamp(4.5rem,11vh,7.5rem)] lg:grid-cols-[0.92fr_1.08fr] lg:px-10">
        {/* ─────────────── Left: the pitch + direct lines ─────────────── */}
        <div className="flex flex-col lg:pt-6">
          <motion.h1
            id="contact-heading"
            {...rise(0, 22)}
            className="max-w-[15ch] text-[clamp(2.4rem,5.4vw,4.4rem)] font-extrabold leading-[0.97] tracking-[-0.038em] text-ink"
          >
            Tell us what you&apos;re trying to{" "}
            <span className="text-accent">solve</span>.
          </motion.h1>

          <motion.p
            {...rise(0.1)}
            className="mt-7 max-w-[46ch] text-[clamp(1.05rem,1.3vw,1.2rem)] font-medium leading-[1.6] text-ink/65"
          >
            Building a new product, modernizing an enterprise platform, raising
            software quality or taking AI into production — start the
            conversation and we&apos;ll bring the right engineers to it.
          </motion.p>

          <motion.div {...rise(0.2)} className="mt-11 flex flex-col gap-9">
            <div className="border-t border-ink/12 pt-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/60">
                Talk to us directly
              </p>
              <a
                href={PHONE_HREF}
                className="group mt-3.5 inline-flex items-center gap-3 text-[clamp(1.35rem,2.1vw,1.85rem)] font-extrabold tracking-[-0.025em] text-ink"
              >
                <Phone
                  className="h-5 w-5 text-accent"
                  strokeWidth={2.1}
                  aria-hidden="true"
                />
                <span className="border-b-2 border-transparent transition-colors duration-200 group-hover:border-accent">
                  {PHONE_DISPLAY}
                </span>
              </a>
            </div>

            <div className="border-t border-ink/12 pt-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/60">
                Offices
              </p>
              <ul className="mt-4 grid gap-5 sm:grid-cols-2">
                {OFFICES.map((o) => (
                  <li key={o.city} className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[15px] font-bold tracking-[-0.01em] text-ink">
                        {o.city},{" "}
                        <span className="text-ink/60">{o.region}</span>
                      </p>
                      <p className="mt-0.5 text-[13.5px] font-medium leading-[1.45] text-ink/60">
                        {o.role}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* ──────────── Right: the standout dark form panel ──────────── */}
        <motion.div
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, y: 28 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.95, ease: EASE, delay: 0.18 },
              })}
          className="relative overflow-hidden rounded-2xl bg-graphite p-6 shadow-[0_34px_80px_-42px_rgba(8,8,8,0.62)] sm:p-9 lg:p-10"
        >
          {submitted ? (
            <div className="flex min-h-[22rem] flex-col items-start justify-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white">
                <Check className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
              </div>
              <h2 className="text-[clamp(1.4rem,2vw,1.9rem)] font-extrabold tracking-[-0.025em] text-paper">
                Almost there.
              </h2>
              <p className="max-w-[46ch] text-[15px] font-medium leading-[1.6] text-paper/70">
                This form isn&apos;t connected to a live inbox yet, so your
                message hasn&apos;t been sent. Please call{" "}
                <a
                  href={PHONE_HREF}
                  className="font-bold text-paper underline decoration-accent decoration-2 underline-offset-2"
                >
                  {PHONE_DISPLAY}
                </a>{" "}
                and we&apos;ll pick it up right away — direct delivery is being
                wired up now.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 rounded-full border border-paper/25 px-6 py-3 text-[14px] font-bold text-paper transition-colors duration-200 hover:border-paper/55 hover:bg-paper/[0.06]"
              >
                Back to the form
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2.5">
                <AccentMark className="h-3.5 w-3.5 shrink-0 text-accent" />
                <h2 className="text-[clamp(1.3rem,1.7vw,1.65rem)] font-extrabold tracking-[-0.025em] text-paper">
                  Start the conversation
                </h2>
              </div>
              <p className="mt-2 text-[14px] font-medium leading-[1.55] text-paper/60">
                Short form, a real reply — usually within one business day.
              </p>

              <div className="mt-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-paper/55">
                  I&apos;d like to
                </p>
                <ul className="mt-3.5 flex flex-wrap gap-2">
                  {INTERESTS.map((item) => {
                    const active = item === interest;
                    return (
                      <li key={item}>
                        <button
                          type="button"
                          onClick={() => setInterest(item)}
                          aria-pressed={active}
                          className={`rounded-full border px-3.5 py-2 text-[13px] font-semibold tracking-[-0.005em] transition-colors duration-200 ${
                            active
                              ? "border-paper bg-paper text-ink"
                              : "border-paper/20 text-paper/70 hover:border-paper/50 hover:text-paper"
                          }`}
                        >
                          {item}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <form
                noValidate
                onSubmit={handleSubmit}
                className="mt-8 flex flex-col gap-5"
              >
                <input type="hidden" name="interest" value={interest} />

                <div className="grid gap-5 sm:grid-cols-2">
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
                </div>

                <Field
                  id="company"
                  name="company"
                  label="Company"
                  autoComplete="organization"
                  optional
                />

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="message"
                    className="text-[13px] font-bold tracking-[-0.005em] text-paper"
                  >
                    What are you trying to solve?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={`resize-y rounded-xl border bg-ink/25 px-4 py-3 text-[15px] font-medium text-paper caret-accent outline-none transition-colors duration-200 focus:ring-2 focus:ring-accent/50 ${
                      errors.message
                        ? "border-[#ff7a7a]/70 focus:border-[#ff7a7a]"
                        : "border-paper/15 focus:border-accent"
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      className="text-[13px] font-semibold text-[#ff7a7a]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="group mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-[15px] font-bold text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-accent-600"
                >
                  Send message
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                </button>
                <p className="text-[12.5px] font-medium leading-[1.5] text-paper/55">
                  We&apos;ll only use your details to reply. No lengthy forms, no
                  spam.
                </p>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </section>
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
      <label
        htmlFor={id}
        className="text-[13px] font-bold tracking-[-0.005em] text-paper"
      >
        {label}
        {optional && (
          <span className="ml-1.5 font-medium text-paper/50">(optional)</span>
        )}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`h-12 rounded-xl border bg-ink/25 px-4 text-[15px] font-medium text-paper caret-accent outline-none transition-colors duration-200 focus:ring-2 focus:ring-accent/50 ${
          error
            ? "border-[#ff7a7a]/70 focus:border-[#ff7a7a]"
            : "border-paper/15 focus:border-accent"
        }`}
      />
      {error && (
        <p id={`${id}-error`} className="text-[13px] font-semibold text-[#ff7a7a]">
          {error}
        </p>
      )}
    </div>
  );
}
