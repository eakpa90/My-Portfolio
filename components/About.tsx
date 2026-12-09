import { GraduationCap, MapPin, Code2, Compass } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { SITE } from "@/lib/data";

const FACTS = [
  { icon: MapPin, label: "Based in", value: SITE.location },
  { icon: Code2, label: "Focus", value: "Python & Go — backend / CLI systems" },
  { icon: GraduationCap, label: "Education", value: "HND, Accountancy — Benue State Polytechnic" },
  { icon: Compass, label: "Currently", value: "Software Engineering Fellow, Learn2Earn" },
] as const;

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-line/60">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading eyebrow="About" title="A developer's path, honestly told" />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-mist sm:text-lg">
              <p>
                I&apos;m Elias Akpa, a software developer based in Makurdi, Nigeria. My
                route into programming came through a background in accountancy —
                a field built on structure, accuracy, and careful handling of
                numbers and records. That mindset carries over directly into how
                I write code: clear inputs, explicit rules, and systems that stay
                consistent even when something unexpected happens.
              </p>
              <p>
                Most of my work so far lives on the command line and in{" "}
                <strong className="font-semibold text-slate-100">backend-style problem solving</strong> —
                a helpdesk ticket system with enforced workflows, an ATM simulation
                designed defensively around failure cases, a backtracking Sudoku
                solver in Go, and small tools that transform text and numbers
                reliably. I enjoy the kind of problems where correctness matters
                more than decoration.
              </p>
              <p>
                I&apos;m a{" "}
                <strong className="font-semibold text-slate-100">
                  Software Engineering Fellow at Learn2Earn
                </strong>
                , building practical skills in Python and Go, programming
                fundamentals, and Git/GitHub workflow. My goal is simple: keep
                building real, working software — and keep getting better at it,
                one shipped project at a time.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-2xl border border-line bg-panel/60 p-2">
              <ul className="divide-y divide-line/70">
                {FACTS.map((fact) => (
                  <li key={fact.label} className="flex items-start gap-4 px-4 py-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-coal text-accent">
                      <fact.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                        {fact.label}
                      </span>
                      <span className="mt-1 block text-sm font-medium leading-relaxed text-slate-100">
                        {fact.value}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-4 px-1 font-mono text-xs leading-relaxed text-slate-500">
              {"//"} Everything on this page maps to a public repository or a
              stated credential — no invented titles, metrics, or demos.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
