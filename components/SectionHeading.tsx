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
  const indexFreeEyebrow = eyebrow.replace(/^\d+\s*\/\s*/, "");

  return (
    <div className="mb-10 flex flex-col gap-3 border-b border-line pb-5 md:flex-row md:items-end md:justify-between">
      <div>
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
          {indexFreeEyebrow}
        </span>
        <h2 className="mt-1.5 font-[family-name:var(--font-display)] text-3xl font-semibold leading-[1.05] tracking-[-0.035em] text-ink sm:text-[2.5rem]">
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
