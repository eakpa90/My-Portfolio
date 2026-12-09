import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <Reveal>
          <SectionHeading title="About Me" />
          <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-line bg-panel/70 px-8 py-9 text-center shadow-[0_12px_35px_rgba(0,0,0,0.4)] backdrop-blur transition hover:border-accent/50 sm:px-12">
            <p className="leading-relaxed text-slate-200">
              I&apos;m a software developer from Makurdi, Nigeria, with a
              background in accountancy — a field that taught me precision,
              discipline, and respect for correctness. I now apply those
              habits to software: structured thinking, careful handling of
              inputs and edge cases, and systems that behave reliably.
            </p>
            <p className="mt-4 leading-relaxed text-slate-200">
              My work is centred on Python and Go — command-line applications,
              backend systems, and practical problem-solving tools. I&apos;m
              currently a <span className="text-white">Software Engineering Fellow at Learn2Earn</span>,
              building real software and documenting it publicly on GitHub.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
