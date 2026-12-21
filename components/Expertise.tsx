import { skillTracks } from "@/content/skills";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { SkillGroup } from "./SkillGroup";

export function Expertise() {
  const verifiedTracks = skillTracks.filter((track) => track.verified);

  return (
    <Section id="expertise" className="bg-surface-subtle">
      <SectionHeading
        eyebrow="03 / Professional Expertise"
        title="Data Science & Software Engineering"
        description="Every skill belongs to one of two tracks and is grouped by verified project evidence into Proficient, Intermediate, and Currently Learning."
      />

      {/* Legend */}
      <div className="mb-8 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-xs">
        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
          Proficiency tiers:
        </span>
        <span className="rounded-md border border-accent/40 bg-accent-soft px-2.5 py-0.5 font-medium text-accent">
          Proficient
        </span>
        <span className="rounded-md border border-line bg-surface px-2.5 py-0.5 font-medium text-ink">
          Intermediate
        </span>
        <span className="rounded-md border border-dashed border-line bg-surface-subtle px-2.5 py-0.5 font-medium text-ink-muted">
          Currently Learning
        </span>
      </div>

      <p className="mb-8 rounded-lg border border-dashed border-line bg-surface px-4 py-3 text-xs leading-relaxed text-ink-muted">
        <strong className="text-ink">Currently learning:</strong> Embeddings, vector databases, semantic search, LangGraph, TypeScript, C++, Hugging Face, and broader ETL/data-pipeline tooling. These skills are listed only because they appear in the resume or study plan, not because project evidence is complete.
      </p>

      <div className="space-y-12">
        {verifiedTracks.map((track) => (
          <div key={track.id} id={track.id} className="scroll-mt-24">
            <div className="mb-5 flex flex-col justify-between gap-2 border-b border-line pb-3 sm:flex-row sm:items-end">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-sm font-semibold text-accent">
                  {track.index}
                </span>
                <h3 className="font-serif text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                  {track.label}
                </h3>
              </div>
              <p className="max-w-xl text-xs leading-relaxed text-ink-muted sm:text-sm">
                {track.summary}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {track.groups.map((group) => (
                <SkillGroup key={group.id} group={group} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
