type Props = {
  title: string;
  description?: string;
};

/** Centered section title with a short gradient underline (reference style). */
export default function SectionHeading({ title, description }: Props) {
  return (
    <div className="text-center">
      <h2 className="font-display text-3xl font-semibold tracking-tight text-white">
        {title}
      </h2>
      <div
        className="mx-auto mt-3 h-[3px] w-14 rounded-full bg-gradient-to-r from-accent to-accent2 shadow-[0_0_10px_rgba(45,212,191,0.5)]"
        aria-hidden="true"
      />
      {description ? (
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-mist">{description}</p>
      ) : null}
    </div>
  );
}
