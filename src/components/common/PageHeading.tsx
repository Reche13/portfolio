interface Props {
  heading: string;
  subHeading?: string;
  eyebrow?: string;
}

export const PageHeading = ({ heading, subHeading, eyebrow }: Props) => {
  return (
    <div>
      {eyebrow ? (
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="mt-3 font-display text-5xl tracking-tight text-ink sm:text-6xl">
        {heading}
      </h1>
      {subHeading ? (
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
          {subHeading}
        </p>
      ) : null}
    </div>
  );
};
