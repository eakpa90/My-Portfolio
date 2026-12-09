import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <Reveal>
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-accent">
          <span aria-hidden="true">{"// "}</span>
          {eyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 leading-relaxed text-mist">{description}</p>
        ) : null}
      </div>
    </Reveal>
  );
}
