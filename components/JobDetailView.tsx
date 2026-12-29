"use client";

import { useRef, useState, type DragEvent, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "./reducedMotion";
import { ArrowLeft, ArrowRight, Check, UploadCloud } from "lucide-react";
import { EASE } from "./Reveal";
import { AccentMark } from "./icons";
import type { Role } from "./careersData";

const HEAR_OPTIONS = [
  "Recruiter",
  "Current Employee",
  "LinkedIn",
  "Job Site",
  "NForce One Website",
  "Career Fair",
  "Other",
] as const;

const FIELD =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-[15px] font-medium text-ink placeholder:text-ink/35 transition-colors duration-200 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/25";
const LABEL = "mb-2 block text-[13px] font-bold tracking-[-0.005em] text-ink";

type Tab = "details" | "apply";

export default function JobDetailView({ role }: { role: Role }) {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<Tab>("details");

  const fileRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function setFileFromList(files: FileList | null) {
    if (files && files.length > 0) setFileName(files[0].name);
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files;
    setFileFromList(dropped);
    if (fileRef.current && dropped.length > 0) fileRef.current.files = dropped;
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // UI only for now — no backend wired. Show the confirmation state.
    setSubmitted(true);
  }

  return (
    <>
      {/* ───────────────────────── Header ───────────────────────── */}
      <section className="relative w-full overflow-hidden bg-paper">
        <div className="mx-auto w-full max-w-shell px-5 pt-[clamp(2.5rem,7vh,4.5rem)] pb-[clamp(1.5rem,4vh,2.5rem)] lg:px-10">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 text-[13px] font-bold text-ink/55 transition-colors hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2.2} />
              All openings
            </Link>
          </motion.div>

          <div className="mx-auto mt-8 max-w-[62ch] text-center">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE, delay: 0.06 }}
              className="flex items-center justify-center gap-3"
            >
              <AccentMark className="h-2.5 w-2.5 shrink-0 text-accent" />
              <span className="text-[12px] font-bold tracking-[-0.005em] text-ink/55">
                <span className="text-accent">{role.category}</span>
                <span aria-hidden="true" className="px-2 text-ink/25">
                  ·
                </span>
                {role.type}
              </span>
            </motion.div>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.12 }}
              className="mt-5 text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink"
            >
              {role.title}
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.18 }}
              className="mx-auto mt-5 max-w-[56ch] text-[clamp(1.05rem,1.3vw,1.2rem)] font-medium leading-[1.6] text-ink/65"
            >
              {role.blurb}
            </motion.p>
          </div>

          {/* ── Centered Details / Apply toggle ── */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.24 }}
            className="mt-10 flex justify-center"
          >
            <div
              role="tablist"
              aria-label="Job details and application"
              className="inline-flex items-center rounded-full border border-ink/12 bg-white p-1 shadow-[0_1px_0_rgba(8,8,8,0.04),0_12px_28px_-20px_rgba(8,8,8,0.35)]"
            >
              {(
                [
                  { id: "details", label: "Details" },
                  { id: "apply", label: "Apply" },
                ] as const
              ).map((t) => {
                const isActive = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setTab(t.id)}
                    className={`relative rounded-full px-7 py-2.5 text-[14px] font-bold tracking-[-0.01em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
                      isActive ? "text-paper" : "text-ink/55 hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="career-tab-pill"
                        transition={{ duration: 0.3, ease: EASE }}
                        className="absolute inset-0 -z-0 rounded-full bg-accent"
                      />
                    )}
                    <span className="relative z-10">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ──────────────────────── Tab content ──────────────────────── */}
      <section className="relative w-full bg-paper pb-[clamp(4rem,10vh,7rem)]">
        <div className="mx-auto w-full max-w-shell px-5 pt-[clamp(2rem,5vh,3.5rem)] lg:px-10">
          <AnimatePresence mode="wait" initial={false}>
            {tab === "details" ? (
              <motion.div
                key="details"
                role="tabpanel"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="mx-auto grid max-w-[880px] gap-x-14 gap-y-12 md:grid-cols-2"
              >
                <div>
                  <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
                    What you&apos;ll do
                  </h2>
                  <ul className="mt-6 space-y-3.5">
                    {role.responsibilities.map((item) => (
                      <li key={item} className="flex gap-3.5">
                        <AccentMark className="mt-[7px] h-2 w-2 shrink-0 text-accent" />
                        <span className="text-[15.5px] font-medium leading-[1.55] text-ink/75">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45">
                    What you&apos;ll bring
                  </h2>
                  <ul className="mt-6 space-y-3.5">
                    {role.requirements.map((item) => (
                      <li key={item} className="flex gap-3.5">
                        <AccentMark className="mt-[7px] h-2 w-2 shrink-0 text-accent" />
                        <span className="text-[15.5px] font-medium leading-[1.55] text-ink/75">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-2 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setTab("apply")}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-[15px] font-bold text-paper transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                  >
                    Apply for this role
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={2.2}
                    />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="apply"
                role="tabpanel"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="mx-auto max-w-[560px]"
              >
                <div className="overflow-hidden rounded-3xl border border-ink/12 bg-white shadow-[0_1px_0_rgba(8,8,8,0.04),0_24px_48px_-28px_rgba(8,8,8,0.28)]">
                  <div className="border-b border-ink/10 px-6 py-5 sm:px-8">
                    <h2 className="text-[clamp(1.25rem,1.8vw,1.55rem)] font-extrabold tracking-[-0.025em] text-ink">
                      Apply now
                    </h2>
                    <p className="mt-1.5 text-[13.5px] font-medium text-ink/55">
                      {role.title} · {role.type}
                    </p>
                  </div>

                  {submitted ? (
                    <div className="flex flex-col items-center gap-4 px-6 py-14 text-center sm:px-8">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-paper">
                        <Check className="h-7 w-7" strokeWidth={2.4} />
                      </span>
                      <h3 className="text-[1.25rem] font-extrabold tracking-[-0.02em] text-ink">
                        Application received
                      </h3>
                      <p className="max-w-[40ch] text-[14.5px] font-medium leading-[1.55] text-ink/60">
                        Thanks for applying to the {role.title} role. Our team will
                        review your application and reach out if there&apos;s a fit.
                      </p>
                      <Link
                        href="/careers"
                        className="mt-2 inline-flex items-center gap-2 text-[14px] font-bold text-accent transition-colors hover:brightness-110"
                      >
                        Back to all openings
                        <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                      </Link>
                    </div>
                  ) : (
                    <form onSubmit={onSubmit} className="space-y-6 px-6 py-7 sm:px-8">
                      <div>
                        <label htmlFor="name" className={LABEL}>
                          Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Type here…"
                          className={FIELD}
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className={LABEL}>
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="hello@example.com"
                          className={FIELD}
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className={LABEL}>
                          Phone number
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="1-415-555-1234"
                          className={FIELD}
                        />
                      </div>

                      {/* Resume upload + drag-and-drop */}
                      <div>
                        <span className={LABEL}>Resume</span>
                        <div
                          onDragOver={(e) => {
                            e.preventDefault();
                            setDragging(true);
                          }}
                          onDragLeave={() => setDragging(false)}
                          onDrop={onDrop}
                          onClick={() => fileRef.current?.click()}
                          className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-7 text-center transition-colors duration-200 ${
                            dragging
                              ? "border-accent bg-accent/[0.04]"
                              : "border-ink/20 hover:border-ink/40"
                          }`}
                        >
                          <UploadCloud
                            className={`h-7 w-7 ${dragging ? "text-accent" : "text-ink/40"}`}
                            strokeWidth={1.8}
                          />
                          {fileName ? (
                            <span className="text-[14px] font-semibold text-ink">
                              {fileName}
                            </span>
                          ) : (
                            <span className="text-[13.5px] font-medium text-ink/55">
                              <span className="font-bold text-accent">Upload a file</span>{" "}
                              or drag and drop here
                            </span>
                          )}
                          <span className="text-[11.5px] font-medium text-ink/40">
                            PDF, DOC or DOCX
                          </span>
                          <input
                            ref={fileRef}
                            id="resume"
                            name="resume"
                            type="file"
                            accept=".pdf,.doc,.docx"
                            className="sr-only"
                            onChange={(e) => setFileFromList(e.target.files)}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="linkedin" className={LABEL}>
                          LinkedIn
                        </label>
                        <input
                          id="linkedin"
                          name="linkedin"
                          type="url"
                          autoComplete="url"
                          placeholder="https://linkedin.com/in/…"
                          className={FIELD}
                        />
                      </div>

                      {/* Work authorization */}
                      <fieldset>
                        <legend className={LABEL}>
                          Are you legally authorized to work in the United States?
                        </legend>
                        <div className="flex gap-2.5">
                          {["Yes", "No"].map((opt) => (
                            <label
                              key={opt}
                              className="flex-1 cursor-pointer rounded-xl border border-ink/15 px-4 py-3 text-center text-[14px] font-bold text-ink/70 transition-colors duration-200 has-[:checked]:border-accent has-[:checked]:bg-accent has-[:checked]:text-paper hover:border-ink/35 has-[:checked]:hover:border-accent"
                            >
                              <input
                                type="radio"
                                name="work_authorized"
                                value={opt}
                                required
                                className="sr-only"
                              />
                              {opt}
                            </label>
                          ))}
                        </div>
                      </fieldset>

                      {/* How did you hear */}
                      <fieldset>
                        <legend className={LABEL}>
                          How did you hear about this opportunity?
                        </legend>
                        <div className="flex flex-wrap gap-2">
                          {HEAR_OPTIONS.map((opt) => (
                            <label
                              key={opt}
                              className="cursor-pointer rounded-full border border-ink/15 px-4 py-2 text-[13px] font-bold text-ink/70 transition-colors duration-200 has-[:checked]:border-accent has-[:checked]:bg-accent has-[:checked]:text-paper hover:border-ink/35 has-[:checked]:hover:border-accent"
                            >
                              <input
                                type="radio"
                                name="heard_from"
                                value={opt}
                                className="sr-only"
                              />
                              {opt}
                            </label>
                          ))}
                        </div>
                      </fieldset>

                      <button
                        type="submit"
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-[15px] font-bold text-paper transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                      >
                        Submit Application
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          strokeWidth={2.2}
                        />
                      </button>
                    </form>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
