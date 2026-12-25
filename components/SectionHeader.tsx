interface SectionHeaderProps {
  index: string;
  title: string;
  description?: string;
}

export function SectionHeader({ index, title, description }: SectionHeaderProps) {
  const indexFreeLabel = index.replace(/^\d+\s*\/\s*/, "");

  return (
    <div className="mb-10 flex flex-col gap-3 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
      <div>
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
          {indexFreeLabel}
        </span>
        <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-[1.75rem]">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-xl text-sm leading-relaxed text-secondary sm:text-[15px]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
