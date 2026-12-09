import { ArrowUpRight, Check, Github } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { MORE_ON_GITHUB, PROJECTS, SITE, type Project } from "@/lib/data";

function ProjectVisual({ project }: { project: Project }) {
  return (
    <div
      className="overflow-hidden rounded-xl border border-line bg-ink/80"
      aria-hidden="true"
    >
      <div className="flex items-center gap-2 border-b border-line/70 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate font-mono text-[11px] text-slate-500">
          {project.visual.file}
        </span>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[11.5px] leading-[1.7] text-slate-400">
        {project.visual.lines.map((line, i) => (
          <div key={i} className="whitespace-pre">
            {project.visual.kind === "terminal" && line.startsWith("$") ? (
              <span className="text-slate-200">{line}</span>
            ) : (
              line
            )}
          </div>
        ))}
      </pre>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-line bg-panel/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-black/40 sm:p-7">
      <ProjectVisual project={project} />

      <div className="mt-6 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-accent">
            {project.name}
          </h3>
          <p className="mt-1 text-sm text-slate-400">{project.tagline}</p>
        </div>
        <span
          className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium ${
            project.language === "Python"
              ? "border-sky-400/30 bg-sky-400/10 text-sky-300"
              : "border-cyan-300/30 bg-cyan-300/10 text-cyan-200"
          }`}
        >
          {project.language}
        </span>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-mist">{project.description}</p>

      <ul className="mt-4 space-y-2">
        {project.highlights.map((point) => (
          <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-fog">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
        {project.technologies.map((tech) => (
          <li
            key={tech}
            className="rounded-md border border-line bg-coal px-2.5 py-1 font-mono text-[11px] text-slate-300"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center gap-4 pt-7">
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-line bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition hover:border-slate-500 hover:bg-white/[0.08]"
          aria-label={`View ${project.name} source code on GitHub (opens in a new tab)`}
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          View code
        </a>
        <span className="font-mono text-[11px] leading-snug text-slate-500">
          CLI project — run it from source via the repo README
        </span>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-t border-line/60">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Projects"
          title="Featured work"
          description="Real repositories from my GitHub — command-line systems and Go utilities that show how I think about logic, validation, and failure cases. Each card links to its actual source; none of these projects is deployed, so there are no demo links to fake."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 rounded-2xl border border-line bg-coal/60 p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  Also on GitHub
                </h3>
                <p className="mt-1 text-sm text-mist">
                  Earlier exercises and writing that trace the learning path.
                </p>
              </div>
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition hover:text-white"
                aria-label="View all repositories on GitHub (opens in a new tab)"
              >
                github.com/eakpa90
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {MORE_ON_GITHUB.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full rounded-xl border border-line bg-panel/70 p-5 transition hover:border-accent/40 hover:bg-panel"
                    aria-label={`${item.name} on GitHub (opens in a new tab)`}
                  >
                    <span className="flex items-center justify-between font-display text-base font-semibold text-white">
                      {item.name}
                      <ArrowUpRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-mist">
                      {item.description}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
