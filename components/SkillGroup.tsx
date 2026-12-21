import type { SkillGroup as SkillGroupType, SkillLevel } from "@/content/schema";

const levelClasses: Record<SkillLevel, string> = {
  Proficient: "border-accent/40 bg-accent-soft text-accent",
  Intermediate: "border-line bg-surface text-ink",
  "Currently Learning": "border-dashed border-line bg-surface-subtle text-ink-muted",
};

interface SkillGroupProps {
  group: SkillGroupType;
}

export function SkillGroup({ group }: SkillGroupProps) {
  const verifiedSkills = group.skills.filter((s) => s.verified);
  if (!group.verified || verifiedSkills.length === 0) return null;

  return (
    <article className="rounded-xl border border-line bg-surface p-5">
      <h4 className="border-b border-line pb-2.5 text-sm font-semibold text-ink">
        {group.title}
      </h4>

      <div className="mt-3.5 flex flex-wrap gap-2">
        {verifiedSkills.map((skill) => (
          <span
            key={skill.name}
            title={skill.note ? `${skill.level} — ${skill.note}` : skill.level}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium ${levelClasses[skill.level]}`}
          >
            <span>{skill.name}</span>
            <span className="font-mono text-[10px] text-accent">
              · {skill.level === "Currently Learning" ? "Learning" : skill.level}
            </span>
          </span>
        ))}
      </div>
    </article>
  );
}
