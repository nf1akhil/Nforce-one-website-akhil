"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "./reducedMotion";
import {
  MapPin,
  Check,
  ArrowRight,
  ArrowLeft,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
} from "lucide-react";
import { EASE } from "./Reveal";

/* The contact options from the brief — the first question routes the enquiry to
   the right team. */
const INTERESTS = [
  "Discuss a Project",
  "Explore AI Solutions",
  "Improve Quality Engineering",
  "Discuss Telecom Transformation",
  "Explore Our Services",
] as const;

const OFFICES = [
  {
    city: "Hyderabad",
    region: "India",
    address: "4th Floor, Sanali Spazio, Inorbit Mall Rd, Madhapur, Hyderabad, Telangana, 500081, India",
    email: "contact@nforceone.com",
    phoneDisplay: "+91 9346934833",
    phoneHref: "tel:+919346934833",
  },
  {
    city: "Plano",
    region: "Texas, USA",
    address: "5700 Tennyson Parkway, Suite 300, Plano, Texas, 75024",
    email: "contact@nforceone.com",
    phoneDisplay: "+1 (972) 499-6667",
    phoneHref: "tel:+19724996667",
  },
];

/* Minimal proof points shown above the form in place of the address block.
   Figures match the About page — honest, already-used numbers, no new claims. */
const PROMO = [
  { value: "20+", label: "Years of engineering" },
  { value: "US + India", label: "Plano & Hyderabad" },
  { value: "12+", label: "Services, AI to platforms" },
] as const;

/* Primary line, used in the submitted-state fallback message. */
const PHONE_DISPLAY = "+91 9346934833";
const PHONE_HREF = "tel:+919346934833";

/* Every NForce One social channel — surfaced on the contact page so visitors
   arriving from the "Follow Our Social Media" CTA land on all of them in one
   place. Same accounts as the footer. */
const SOCIALS = [
  { label: "Facebook", href: "https://www.facebook.com/p/NForce-One-61595726082826/", icon: Facebook },
  { label: "Instagram", href: "https://www.instagram.com/nforce_one/", icon: Instagram },
  { label: "YouTube", href: "https://www.youtube.com/@socialmedia_NForceOne", icon: Youtube },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/nforceone/", icon: Linkedin },
] as const;

/* A distinct error red, separate from the brand red used for the primary action. */
const ERROR_RED = "#d92d20";

/* ───────────────────────── Step model ─────────────────────────
   One question per card. Each step owns its prompt, input kind and the key it
   writes into the single values object; the stepper walks the list in order. */
type FormValues = {
  interest: string;
  name: string;
  email: string;
  company: string;
  message: string;
};

type StepKind = "choice" | "text" | "email" | "textarea";
type StepDef = {
  key: keyof FormValues;
  kind: StepKind;
  question: string;
  help: string;
  label?: string;
  placeholder?: string;
  autoComplete?: string;
  options?: readonly string[];
  optional?: boolean;
};

const STEPS: StepDef[] = [
  {
    key: "interest",
    kind: "choice",
    question: "What would you like to talk about?",
    help: "Pick the closest. It points your note at the right team.",
    options: INTERESTS,
  },
  {
    key: "name",
    kind: "text",
    question: "Who are we speaking with?",
    help: "Just your name, so we know who we're replying to.",
    label: "Your name",
    placeholder: "Jane Doe",
    autoComplete: "name",
  },
  {
    key: "email",
    kind: "email",
    question: "Where should we reply?",
    help: "We'll reach out using this email, so use one you check.",
    label: "Work email",
    placeholder: "you@company.com",
    autoComplete: "email",
  },
  {
    key: "company",
    kind: "text",
    question: "Which company are you with?",
    help: "Optional. Skip it if you'd rather not say.",
    label: "Company",
    placeholder: "Company name",
    autoComplete: "organization",
    optional: true,
  },
  {
    key: "message",
    kind: "textarea",
    question: "What are you trying to solve?",
    help: "A line or two is plenty to get us started.",
    label: "Your message",
    placeholder: "We're taking an AI feature into production and need…",
  },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(key: keyof FormValues, value: string): string {
  const v = value.trim();
  switch (key) {
    case "interest":
      return v ? "" : "Pick one so we can point you to the right team.";
    case "name":
      return v ? "" : "Please tell us your name.";
    case "email":
      if (!v) return "A business email helps us reply.";
      return EMAIL_RE.test(v) ? "" : "That email doesn't look right.";
    case "message":
      return v ? "" : "Add a line on what you're trying to solve.";
    default:
      return ""; // company is optional
  }
}

const EMPTY: FormValues = { interest: "", name: "", email: "", company: "", message: "" };

export default function ContactView() {
  const reduce = useReducedMotion();

  const [values, setValues] = useState<FormValues>(EMPTY);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;
  const ready =
    current.kind === "choice" ||
    Boolean(current.optional) ||
    values[current.key].trim().length > 0;

  // Move focus to the step's input whenever the card changes.
  useEffect(() => {
    if (!submitted && current.kind !== "choice") inputRef.current?.focus();
  }, [step, submitted, current.kind]);

  function setValue(key: keyof FormValues, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (error) setError("");
  }

  function advance() {
    setDir(1);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function goNext() {
    const err = validate(current.key, values[current.key]);
    if (err) {
      setError(err);
      return;
    }
    setError("");
    if (isLast) {
      setSubmitted(true);
      return;
    }
    advance();
  }

  function goBack() {
    if (step === 0) return;
    setError("");
    setDir(-1);
    setStep((s) => s - 1);
  }

  function skip() {
    setError("");
    advance();
  }

  // Single choice auto-advances to the next card after a brief confirm beat.
  function selectChoice(option: string) {
    setValues((v) => ({ ...v, interest: option }));
    setError("");
    if (reduce) {
      advance();
      return;
    }
    window.setTimeout(advance, 170);
  }

  function reset() {
    setSubmitted(false);
    setValues(EMPTY);
    setStep(0);
    setDir(1);
    setError("");
  }

  const cardVariants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 34 : -34 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -34 : 34 }),
  };

  return (
    <section
      aria-labelledby="contact-heading"
      className="relative w-full bg-paper"
    >
      <div className="mx-auto w-full max-w-shell px-5 pt-[clamp(2.5rem,6vh,4.5rem)] pb-[clamp(4rem,10vh,7rem)] lg:px-10">
        {/* Intro — the promise, with the direct lines kept up top */}
        <div className="mx-auto mb-[clamp(2.5rem,6vh,4rem)] text-center">
          <h1
            id="contact-heading"
            className="whitespace-nowrap text-[clamp(1.05rem,4.3vw,3.4rem)] font-extrabold leading-[1.05] tracking-[-0.038em] text-ink"
          >
            Book a <span className="text-accent">Free</span> Consultation now
          </h1>

          <div className="mt-9 flex justify-center">
            <div className="inline-flex flex-wrap items-stretch justify-center gap-x-8 gap-y-4 rounded-2xl bg-ink/[0.04] px-6 py-4 ring-1 ring-ink/[0.05] sm:gap-x-10 sm:px-8">
              {PROMO.map((p, i) => (
                <div
                  key={p.label}
                  className={`text-center ${
                    i > 0 ? "sm:border-l sm:border-ink/10 sm:pl-8 md:pl-10" : ""
                  }`}
                >
                  <p className="text-[clamp(1.2rem,2.2vw,1.6rem)] font-extrabold leading-none tracking-[-0.03em] text-ink">
                    {p.value}
                  </p>
                  <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.09em] text-ink/45">
                    {p.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Segmented progress — one segment per step, filled up to the
            current step. Hidden once the flow is complete. */}
        {!submitted && (
          <div
            className="mx-auto mb-9 flex max-w-[860px] items-center justify-center gap-2"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={STEPS.length}
            aria-valuenow={step + 1}
            aria-label="Form progress"
          >
            {STEPS.map((s, i) => (
              <motion.span
                key={s.key}
                className={`h-1.5 w-10 rounded-full sm:w-14 ${
                  i <= step ? "bg-accent" : "bg-accent/20"
                }`}
                initial={false}
                animate={{ opacity: 1 }}
                transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
              />
            ))}
          </div>
        )}

        {/* The card */}
        <motion.div
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, y: 24 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.8, ease: EASE },
              })}
          className="relative mx-auto flex min-h-[26rem] w-full max-w-[860px] flex-col rounded-[28px] bg-white p-7 shadow-[0_40px_90px_-50px_rgba(8,8,8,0.4)] ring-1 ring-ink/[0.06] sm:p-11 lg:p-14"
        >
          {submitted ? (
            <div className="flex flex-1 flex-col items-start justify-center gap-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white">
                <Check className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
              </div>
              <h2 className="text-[clamp(1.8rem,3.4vw,2.7rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink">
                Almost there.
              </h2>
              <p className="max-w-[50ch] text-[clamp(1rem,1.2vw,1.15rem)] font-medium leading-[1.6] text-ink/60">
                This form isn&apos;t connected to a live inbox yet, so your
                message hasn&apos;t been sent. Please call{" "}
                <a
                  href={PHONE_HREF}
                  className="font-bold text-ink underline decoration-accent decoration-2 underline-offset-2"
                >
                  {PHONE_DISPLAY}
                </a>{" "}
                and we&apos;ll pick it up right away. Direct delivery is being
                wired up now.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-1 rounded-full border border-ink/20 px-6 py-3 text-[14px] font-bold text-ink transition-colors duration-200 hover:border-ink/55 hover:bg-ink/[0.04]"
              >
                Start over
              </button>
            </div>
          ) : (
            <div className="flex flex-1 flex-col">
              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <motion.div
                  key={step}
                  custom={dir}
                  variants={reduce ? undefined : cardVariants}
                  initial={reduce ? undefined : "enter"}
                  animate={reduce ? undefined : "center"}
                  exit={reduce ? undefined : "exit"}
                  transition={{ duration: 0.32, ease: EASE }}
                  className="flex flex-1 flex-col"
                >
                  {/* Prompt */}
                  {current.kind === "choice" ? (
                    <h2 className="text-[clamp(1.9rem,3.6vw,2.9rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink">
                      {current.question}
                    </h2>
                  ) : (
                    <h2
                      id={`q-${current.key}`}
                      className="text-[clamp(1.9rem,3.6vw,2.9rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
                    >
                      {current.question}
                    </h2>
                  )}
                  <p className="mt-4 max-w-[54ch] text-[clamp(1.02rem,1.3vw,1.2rem)] font-medium leading-[1.55] text-ink/55">
                    {current.help}
                  </p>

                  {/* Input */}
                  <div className="mt-8">
                    {current.kind === "choice" ? (
                      <div
                        role="group"
                        aria-label={current.question}
                        className="flex flex-col gap-2.5"
                      >
                        {current.options?.map((opt) => {
                          const active = values.interest === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => selectChoice(opt)}
                              aria-pressed={active}
                              className={`group flex items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left text-[15.5px] font-semibold tracking-[-0.005em] transition-colors duration-200 ${
                                active
                                  ? "border-accent bg-accent/[0.06] text-ink"
                                  : "border-ink/15 text-ink/80 hover:border-ink/40 hover:bg-ink/[0.02] hover:text-ink"
                              }`}
                            >
                              <span>{opt}</span>
                              <ArrowRight
                                className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                                  active
                                    ? "text-accent"
                                    : "text-ink/30 group-hover:translate-x-0.5 group-hover:text-ink/60"
                                }`}
                                strokeWidth={2.2}
                                aria-hidden="true"
                              />
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <>
                        <label
                          htmlFor={current.key}
                          className="text-[14px] font-bold tracking-[-0.005em] text-ink"
                        >
                          {current.label}
                          {current.optional && (
                            <span className="ml-1.5 font-medium text-ink/45">
                              (optional)
                            </span>
                          )}
                        </label>

                        {current.kind === "textarea" ? (
                          <textarea
                            id={current.key}
                            name={current.key}
                            ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                            rows={4}
                            value={values[current.key]}
                            placeholder={current.placeholder}
                            onChange={(e) => setValue(current.key, e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                                e.preventDefault();
                                goNext();
                              }
                            }}
                            aria-invalid={error ? true : undefined}
                            aria-describedby={error ? `${current.key}-error` : undefined}
                            className="mt-2.5 w-full resize-y rounded-xl border bg-white px-4 py-3.5 text-[16px] font-medium text-ink caret-accent outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-ink/35 focus:ring-4 focus:ring-accent/15"
                            style={{
                              borderColor: error ? ERROR_RED : undefined,
                            }}
                          />
                        ) : (
                          <input
                            id={current.key}
                            name={current.key}
                            ref={inputRef as React.RefObject<HTMLInputElement>}
                            type={current.kind === "email" ? "email" : "text"}
                            value={values[current.key]}
                            placeholder={current.placeholder}
                            autoComplete={current.autoComplete}
                            onChange={(e) => setValue(current.key, e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                goNext();
                              }
                            }}
                            aria-invalid={error ? true : undefined}
                            aria-describedby={error ? `${current.key}-error` : undefined}
                            className="mt-2.5 h-14 w-full rounded-xl border bg-white px-4 text-[16px] font-medium text-ink caret-accent outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-ink/35 focus:ring-4 focus:ring-accent/15"
                            style={{
                              borderColor: error ? ERROR_RED : undefined,
                            }}
                          />
                        )}

                        <p
                          id={`${current.key}-error`}
                          role="alert"
                          className="mt-2.5 text-[14px] font-semibold"
                          style={{
                            color: ERROR_RED,
                            visibility: error ? "visible" : "hidden",
                          }}
                        >
                          {error || "\u00A0"}
                        </p>
                      </>
                    )}
                  </div>

                  {/* Actions — the choice step advances on selection, so it has
                      no button row. */}
                  {current.kind !== "choice" && (
                    <div className="mt-auto flex items-center gap-4 pt-8">
                      {step > 0 && (
                        <button
                          type="button"
                          onClick={goBack}
                          className="inline-flex items-center gap-1.5 text-[14px] font-bold text-ink/50 transition-colors duration-200 hover:text-ink"
                        >
                          <ArrowLeft className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                          Back
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={goNext}
                        aria-disabled={!ready}
                        className={`group inline-flex items-center gap-3 rounded-full py-2.5 pl-7 pr-2.5 text-[15px] font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-600 ${
                          ready ? "bg-accent" : "bg-accent/70"
                        }`}
                      >
                        {isLast ? "Send message" : "Continue"}
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white">
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                            strokeWidth={2.4}
                            aria-hidden="true"
                          />
                        </span>
                      </button>

                      {current.optional && !isLast && (
                        <button
                          type="button"
                          onClick={skip}
                          className="text-[14px] font-bold text-ink/45 transition-colors duration-200 hover:text-ink"
                        >
                          Skip
                        </button>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </motion.div>

        {/* Offices — moved below the form so the proof points lead above it. */}
        <div className="mx-auto mt-[clamp(2.5rem,6vh,4rem)] grid max-w-[860px] gap-8 rounded-2xl bg-ink/[0.04] px-6 py-6 text-left ring-1 ring-ink/[0.05] sm:grid-cols-2 sm:px-10 sm:py-8">
          {OFFICES.map((o) => (
            <div key={o.city} className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.9} aria-hidden="true" />
              <div>
                <p className="text-[15px] font-bold tracking-[-0.01em] text-ink">
                  {o.city}, <span className="text-ink/55">{o.region}</span>
                </p>
                <p className="mt-1 text-[13.5px] font-medium leading-[1.5] text-ink/55">
                  {o.address}
                </p>
                <a
                  href={`mailto:${o.email}`}
                  className="mt-2 block text-[13.5px] font-semibold text-ink/70 transition-colors duration-200 hover:text-accent"
                >
                  {o.email}
                </a>
                <a
                  href={o.phoneHref}
                  className="mt-0.5 block text-[14px] font-bold tracking-[-0.01em] text-ink transition-colors duration-200 hover:text-accent"
                >
                  {o.phoneDisplay}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Follow us — label on top, social links centered beneath it. */}
        <div className="mx-auto mt-8 flex max-w-[820px] flex-col items-center justify-center gap-4 text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/45">
            Follow us
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {SOCIALS.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-[13.5px] font-semibold text-ink/70 transition-colors duration-200 hover:border-accent hover:text-accent"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                  {s.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
