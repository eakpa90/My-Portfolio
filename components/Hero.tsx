import { Github, MapPin } from "lucide-react";
import { SITE } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:pt-24">
        <div>
          <h1 className="font-display text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-teal-100 via-accent to-accent2 bg-clip-text text-transparent">
              Elias Akpa.
            </span>
          </h1>
          <p className="mt-3 font-display text-xl font-medium text-slate-300 sm:text-2xl">
            I build things for the Web
          </p>
          <p className="mt-4 max-w-lg leading-relaxed text-mist">
            {SITE.title} based in {SITE.location}. I&apos;m focused on building
            functional, reliable applications and practical digital products
            with Python and Go.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#showcase"
              className="rounded-full bg-gradient-to-br from-accent to-teal-700 px-7 py-3 text-sm font-semibold text-white shadow-[0_4px_20px_rgba(45,212,191,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_6px_28px_rgba(45,212,191,0.5)]"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-accent/50 bg-accent/10 px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-accent hover:bg-accent/20"
            >
              Connect with me
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Elias Akpa on GitHub (opens in a new tab)"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-slate-300 transition hover:-translate-y-0.5 hover:border-accent hover:text-white"
            >
              <Github className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-8 inline-flex items-center gap-2 text-sm text-slate-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for software engineering opportunities
          </p>
        </div>

        {/* Glowing identity panel — monogram in place of a portrait photo */}
        <div className="flex justify-center" aria-hidden="true">
          <div className="w-[300px] max-w-full rounded-[28px] bg-gradient-to-br from-accent/70 via-accent/20 to-accent2/70 p-[5px] shadow-[0_0_35px_rgba(45,212,191,0.35)]">
            <div className="flex aspect-[3/4] flex-col items-center justify-center rounded-[23px] bg-panel px-6 text-center">
              <span className="font-display text-7xl font-bold tracking-tight text-white">
                E<span className="text-accent">A</span>
              </span>
              <span className="mt-5 font-display text-lg font-medium text-white">
                Elias Akpa
              </span>
              <span className="mt-1.5 text-sm text-mist">
                Software Engineer
              </span>
              <span className="mt-1 text-sm text-mist">Python &amp; Go Developer</span>
              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                {SITE.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
