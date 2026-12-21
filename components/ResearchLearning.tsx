import { researchLearningTracks } from "@/data/expertise";
import { SectionHeader } from "./SectionHeader";

export function ResearchLearning() {
  return (
    <section
      id="research-learning"
      className="border-t border-border bg-surface px-6 py-16 sm:px-10 sm:py-20 lg:px-14"
    >
      <SectionHeader
        index="05 / Research & Learning"
        title="AI, RAG Systems & Software Engineering"
        description="Structured deep-dive tracks exploring Generative AI, Retrieval-Augmented Generation, Agentic workflows, and disciplined Software Engineering."
      />

      <div className="space-y-6">
        {researchLearningTracks.map((track) => (
          <article
            key={track.id}
            id={track.id}
            className="scroll-mt-24 rounded-xl border border-border bg-surface-muted p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 lg:flex-row lg:items-end">
              <div>
                <span className="inline-flex items-center rounded-md bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                  {track.index}
                </span>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
                  {track.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent">
                  {track.tagline}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {track.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-secondary sm:text-[15px]">
              {track.summary}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {track.focusPoints.map((point) => (
                <div
                  key={point.title}
                  className="rounded-lg border border-border bg-surface p-4"
                >
                  <h4 className="text-sm font-semibold text-foreground">
                    {point.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-secondary sm:text-[13px]">
                    {point.detail}
                  </p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
