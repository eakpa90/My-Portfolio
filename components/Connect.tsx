import { ArrowUpRight, Download, Github, Mail, MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { SITE } from "@/lib/data";

export default function Connect() {
  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <Reveal>
          <SectionHeading title="Connect with me" />
          <p className="mt-4 text-center text-mist">
            Find me online — I&apos;m open to software engineering roles and
            collaborations.
          </p>

          <div className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-2">
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Elias Akpa on GitHub (opens in a new tab)"
              className="flex items-center gap-4 rounded-2xl border border-line bg-panel/70 px-6 py-5 backdrop-blur transition hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-[0_8px_24px_rgba(45,212,191,0.25)]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                <Github className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-display font-medium text-white">GitHub</span>
                <span className="block text-sm text-slate-400">{SITE.githubHandle}</span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 text-slate-500" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${SITE.email}`}
              aria-label={`Email Elias Akpa at ${SITE.email}`}
              className="flex items-center gap-4 rounded-2xl border border-line bg-panel/70 px-6 py-5 backdrop-blur transition hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-[0_8px_24px_rgba(45,212,191,0.25)]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-display font-medium text-white">Email</span>
                <span className="block truncate text-sm text-slate-400">{SITE.email}</span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            </a>
          </div>

          <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-6 rounded-3xl border border-accent/40 bg-gradient-to-br from-accent/15 to-panel px-8 py-8 shadow-[0_12px_35px_rgba(0,0,0,0.45)] backdrop-blur sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold text-white">
                Contact Details
              </h3>
              <p className="mt-3 flex items-center gap-2 text-sm text-slate-200">
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                {SITE.email}
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-sm text-slate-200">
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                {SITE.location} — open to remote opportunities
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-accent to-teal-700 px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_20px_rgba(45,212,191,0.35)] transition hover:-translate-y-0.5"
              >
                Send an Email
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SITE.cvPath}
                download="Elias-Akpa-CV.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/10 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-accent"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
