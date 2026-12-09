import { Braces, LayoutTemplate, TerminalSquare } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { SKILL_GROUPS } from "@/lib/data";

const ICONS: Record<string, typeof Braces> = {
  programming: Braces,
  frontend: LayoutTemplate,
  tools: TerminalSquare,
};

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-line/60 bg-coal/40">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Skills"
          title="What I actually work with"
          description="Grouped by how I use them. I'm deliberately specific here — these are the technologies behind the projects below, not a wish list."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group, gi) => {
            const Icon = ICONS[group.id] ?? Braces;
            return (
              <Reveal key={group.id} delay={gi * 0.1}>
                <article className="group h-full rounded-2xl border border-line bg-panel/60 p-6 transition-colors duration-300 hover:border-accent/40 hover:bg-panel">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent transition group-hover:bg-accent/20">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {group.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{group.blurb}</p>

                  <ul className="mt-6 space-y-3">
                    {group.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="rounded-xl border border-line/70 bg-coal/70 px-4 py-3 transition hover:border-slate-600"
                      >
                        <span className="block text-sm font-semibold text-slate-100">
                          {skill.name}
                        </span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
                          {skill.note}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-8 text-center font-mono text-xs text-slate-500">
            Currently deepening: backend development with Python &amp; Go, testing,
            and the fundamentals of clean, maintainable code.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
