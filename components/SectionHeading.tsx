interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-col gap-3 border-b border-line pb-5 md:flex-row md:items-end md:justify-between">
      <div>
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
          {eyebrow}
        </span>
        <h2 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-ink sm:text-[1.9rem]">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-[65ch] text-sm leading-relaxed text-ink-muted sm:text-[15px]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
