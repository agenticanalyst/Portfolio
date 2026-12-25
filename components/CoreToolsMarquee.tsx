export function CoreToolsMarquee() {
  const tools = ["Python", "SQL", "Pandas", "Power BI", "FastAPI"];
  const repeated = [...tools, ...tools];

  return (
    <div className="overflow-hidden border-y border-[#222B3D] bg-[#121826]" aria-label="Core tools">
      <div className="tool-marquee-track flex w-max items-center py-5">
        {repeated.map((tool, index) => (
          <span
            key={`${tool}-${index}`}
            className="flex items-center whitespace-nowrap px-8 font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.025em] text-[#EEF1F7] sm:px-12 sm:text-2xl"
          >
            {tool}
            <span aria-hidden="true" className="ml-8 h-1.5 w-1.5 rounded-full bg-[#5B8CFF] sm:ml-12" />
          </span>
        ))}
      </div>
    </div>
  );
}
