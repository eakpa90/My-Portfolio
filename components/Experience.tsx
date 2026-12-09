import { Briefcase, GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const FELLOWSHIP_POINTS = [
  "Practical software engineering training with a focus on building real, working programs — not just theory.",
  "Python and Go development: CLI applications, problem-solving exercises, and structured data handling.",
  "Programming fundamentals — algorithms, control flow, functions, and defensive handling of invalid input and edge cases.",
  "Version control with Git and GitHub: repositories, commits, and documenting projects so others can run them.",
];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-line/60 bg-coal/40">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Experience"
          title="Training & background"
          description="My software engineering experience so far is through my fellowship training. My earlier professional background is in accountancy — listed separately below so the two are never confused."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Fellowship timeline */}
          <Reveal>
            <ol className="relative border-l border-line pl-8">
              <li className="relative pb-2">
                <span
                  className="absolute -left-[37px] top-1 flex h-4 w-4 items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="h-3 w-3 rounded-full border-2 border-accent bg-ink" />
                </span>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  February 2026 — Present
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                  Software Engineering Fellow
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-400">Learn2Earn</p>
                <ul className="mt-5 space-y-3">
                  {FELLOWSHIP_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-fog sm:text-base"
                    >
                      <Briefcase
                        className="mt-1 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            </ol>

            <p className="mt-8 rounded-xl border border-line bg-panel/60 px-5 py-4 font-mono text-xs leading-relaxed text-slate-400">
              {"//"} Evidence of this work is public: 23 repositories on{" "}
              <a
                href="https://github.com/eakpa90"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline-offset-4 hover:underline"
              >
                github.com/eakpa90
              </a>{" "}
              — Python and Go projects built during training.
            </p>
          </Reveal>

          {/* Previous background + education */}
          <div className="space-y-6">
            <Reveal delay={0.1}>
              <article className="rounded-2xl border border-line bg-panel/60 p-6 sm:p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
                  Previous professional background
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  Accountancy
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  Before software, my professional field was accountancy. It taught
                  precision with numbers, disciplined record-keeping, and respect
                  for rules and reconciliation — habits that transfer directly to
                  building reliable software. This is my earlier career background,
                  not software engineering employment.
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.18}>
              <article className="rounded-2xl border border-line bg-panel/60 p-6 sm:p-7">
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
                  <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" />
                  Education
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  Higher National Diploma (HND), Accountancy
                </h3>
                <p className="mt-1 text-sm text-slate-400">Benue State Polytechnic</p>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  Higher National Diploma in Accountancy — the analytical foundation
                  behind my problem-solving approach today.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
