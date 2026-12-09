"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Github, Mail, MapPin, Send } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { SITE } from "@/lib/data";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const INITIAL: Fields = { name: "", email: "", subject: "", message: "" };

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (fields.name.trim().length < 2)
    errors.name = "Please enter your name (at least 2 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (fields.subject.trim().length < 3)
    errors.subject = "Please add a short subject (at least 3 characters).";
  if (fields.message.trim().length < 10)
    errors.message = "Please write a message of at least 10 characters.";
  if (fields.message.length > 2000)
    errors.message = "Please keep the message under 2,000 characters.";
  return errors;
}

export default function Contact() {
  const [fields, setFields] = useState<Fields>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const update = (key: keyof Fields) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFields((prev) => ({ ...prev, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setSent(false);
  };

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // No backend on a static portfolio: hand the composed message to the
    // visitor's own mail client so it genuinely reaches Elias.
    const subject = encodeURIComponent(fields.subject.trim());
    const body = encodeURIComponent(
      `${fields.message.trim()}\n\n— ${fields.name.trim()} (${fields.email.trim()})`,
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-coal px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 transition focus:border-accent focus:outline-none ${
      hasError ? "border-red-400/60" : "border-line hover:border-slate-600"
    }`;

  return (
    <section id="contact" className="scroll-mt-20 border-t border-line/60">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something reliable"
          description="Looking for a software engineer who sweats the details — validation, edge cases, and code that behaves? My inbox is open for roles, collaborations, and good problems."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="space-y-4">
              <a
                href={`mailto:${SITE.email}`}
                className="group flex items-start gap-4 rounded-2xl border border-line bg-panel/60 p-5 transition hover:border-accent/40 hover:bg-panel"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                    Email
                  </span>
                  <span className="mt-1 block break-all text-base font-medium text-white group-hover:text-accent">
                    {SITE.email}
                  </span>
                </span>
              </a>

              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-2xl border border-line bg-panel/60 p-5 transition hover:border-accent/40 hover:bg-panel"
                aria-label="Elias Akpa on GitHub (opens in a new tab)"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-coal text-slate-200">
                  <Github className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                    GitHub
                  </span>
                  <span className="mt-1 block text-base font-medium text-white group-hover:text-accent">
                    github.com/eakpa90
                  </span>
                  <span className="mt-0.5 block text-sm text-mist">
                    All featured projects, with source and READMEs
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-line bg-panel/60 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-coal text-accent">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                    Location
                  </span>
                  <span className="mt-1 block text-base font-medium text-white">
                    {SITE.location}
                  </span>
                  <span className="mt-0.5 block text-sm text-mist">
                    Open to remote opportunities
                  </span>
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-2xl border border-line bg-panel/60 p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-200">
                    Your name <span aria-hidden="true" className="text-accent">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={fields.name}
                    onChange={update("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    placeholder="Jane Doe"
                    className={inputClass(Boolean(errors.name))}
                  />
                  {errors.name && (
                    <p id="name-error" role="alert" className="mt-2 text-xs text-red-300">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-200">
                    Email address <span aria-hidden="true" className="text-accent">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={fields.email}
                    onChange={update("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    placeholder="jane@company.com"
                    className={inputClass(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <p id="email-error" role="alert" className="mt-2 text-xs text-red-300">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="subject" className="mb-2 block text-sm font-medium text-slate-200">
                  Subject <span aria-hidden="true" className="text-accent">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={fields.subject}
                  onChange={update("subject")}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  placeholder="Software engineering opportunity"
                  className={inputClass(Boolean(errors.subject))}
                />
                {errors.subject && (
                  <p id="subject-error" role="alert" className="mt-2 text-xs text-red-300">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-200">
                  Message <span aria-hidden="true" className="text-accent">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={fields.message}
                  onChange={update("message")}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : "message-hint"}
                  placeholder="Hi Elias, we're looking for…"
                  className={`${inputClass(Boolean(errors.message))} resize-y`}
                />
                {errors.message ? (
                  <p id="message-error" role="alert" className="mt-2 text-xs text-red-300">
                    {errors.message}
                  </p>
                ) : (
                  <p id="message-hint" className="mt-2 text-xs text-slate-500">
                    {fields.message.length}/2,000 characters
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition hover:bg-accent2 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Send message
              </button>

              {sent && (
                <p
                  role="status"
                  className="mt-4 flex items-start gap-2 rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  Your email app should now be open with the message addressed to{" "}
                  {SITE.email}. If nothing opened, email me directly at that address.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
