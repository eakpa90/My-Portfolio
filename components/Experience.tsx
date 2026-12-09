import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const FELLOWSHIP_POINTS = [
  "Practical software engineering training in Python and Go",
  "Programming fundamentals: algorithms, validation, and edge-case handling",
  "Git and GitHub workflow across 23 public repositories",
];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <Reveal>
          <SectionHeading title="Experience" />
          <div className="mx-auto mt-10 max-w-3xl space-y-5">
            <article className="rounded-3xl border border-line bg-panel/70 px-8 py-8 backdrop-blur transition hover:border-accent/50">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Feb 2026 — Present
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-white">
                Software Engineering Fellow — Learn2Earn
              </h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-mist marker:text-accent">
                {FELLOWSHIP_POINTS.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>

            <article className="rounded-3xl border border-line bg-panel/70 px-8 py-8 backdrop-blur transition hover:border-accent/50">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                Benue State Polytechnic
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-white">
                HND, Accountancy
              </h3>
              <p className="mt-3 leading-relaxed text-mist">
                My earlier professional background is in accountancy — precision,
                record-keeping, and disciplined, rule-based work that now informs
                how I build software.
              </p>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
