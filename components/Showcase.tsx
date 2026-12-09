"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  FileCode2,
  Gauge,
  Server,
  TerminalSquare,
} from "lucide-react";
import { PROJECTS, SITE } from "@/lib/data";

const TABS = [
  { id: "what-i-do", label: "What I do" },
  { id: "projects", label: "Projects" },
  { id: "tech-stack", label: "Tech Stack" },
] as const;

type TabId = (typeof TABS)[number]["id"];

/** Truthful role bars — only roles supported by Elias's stated title/work. */
const ROLES = [
  { icon: Code2, label: "Software Engineer" },
  { icon: FileCode2, label: "Python Developer" },
  { icon: Gauge, label: "Go Developer" },
  { icon: Server, label: "Backend & CLI Systems" },
  { icon: TerminalSquare, label: "Full-Stack Developer" },
];

/** Monogram tiles keep the stack grid clean without external logo assets. */
const STACK = [
  { mark: "Py", name: "Python" },
  { mark: "Go", name: "Go (Golang)" },
  { mark: "JS", name: "JavaScript" },
  { mark: "</>", name: "HTML5" },
  { mark: "#", name: "CSS3" },
  { mark: "Git", name: "Git" },
  { mark: "GH", name: "GitHub" },
  { mark: "VS", name: "VS Code" },
];

export default function Showcase() {
  const [active, setActive] = useState<TabId>("what-i-do");

  return (
    <section id="showcase" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div
          role="tablist"
          aria-label="Showcase"
          className="flex flex-wrap justify-center gap-3 sm:gap-4"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={active === tab.id}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActive(tab.id)}
              className={`rounded-xl border px-6 py-3 text-base font-semibold backdrop-blur transition ${
                active === tab.id
                  ? "border-accent bg-gradient-to-br from-accent to-teal-700 text-white shadow-[0_0_24px_rgba(45,212,191,0.45)]"
                  : "border-line bg-panel/70 text-slate-300 hover:-translate-y-0.5 hover:border-accent hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-10"
        >
          {active === "what-i-do" && (
            <div
              role="tabpanel"
              id="panel-what-i-do"
              aria-labelledby="tab-what-i-do"
              className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3.5"
            >
              {ROLES.map((role) => (
                <div
                  key={role.label}
                  className="flex items-center gap-3 rounded-2xl border border-line bg-gradient-to-b from-accent/15 to-panel px-6 py-5 shadow-[0_8px_20px_rgba(0,0,0,0.4)] transition hover:-translate-y-1 hover:border-accent"
                >
                  <role.icon className="h-5 w-5 text-accent" aria-hidden="true" />
                  <span className="text-sm font-semibold text-white">{role.label}</span>
                </div>
              ))}
            </div>
          )}

          {active === "projects" && (
            <div
              role="tabpanel"
              id="panel-projects"
              aria-labelledby="tab-projects"
              className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2"
            >
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col rounded-2xl border border-line bg-panel/70 p-6 backdrop-blur transition hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_10px_30px_rgba(45,212,191,0.25)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-medium text-white">
                      {project.name}
                    </h3>
                    <span className="shrink-0 rounded-md border border-accent/60 bg-accent/15 px-2 py-0.5 font-mono text-[11px] font-medium text-accent">
                      {project.language}
                    </span>
                  </div>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-mist">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} on GitHub (opens in a new tab)`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition hover:text-white"
                  >
                    View on GitHub
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              ))}
              <p className="text-sm text-slate-500 sm:col-span-2">
                More repositories on{" "}
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-accent underline-offset-4 hover:underline"
                >
                  github.com/eakpa90
                </a>
                . These are command-line projects — run them from source via each
                repo&apos;s README.
              </p>
            </div>
          )}

          {active === "tech-stack" && (
            <div
              role="tabpanel"
              id="panel-tech-stack"
              aria-labelledby="tab-tech-stack"
              className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4"
            >
              {STACK.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-panel/70 px-4 py-6 text-center backdrop-blur transition hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_10px_25px_rgba(45,212,191,0.25)]"
                >
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 font-mono text-base font-semibold text-accent"
                    aria-hidden="true"
                  >
                    {item.mark}
                  </span>
                  <span className="text-sm font-semibold text-white">{item.name}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
