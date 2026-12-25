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
    <article className="border-t border-line pt-4">
      <h4 className="text-sm font-semibold text-ink">{group.title}</h4>

      <div className="mt-4 space-y-4">
        {(["Proficient", "Intermediate", "Currently Learning"] as SkillLevel[]).map((level) => {
          const levelSkills = verifiedSkills.filter((skill) => skill.level === level);
          if (levelSkills.length === 0) return null;
          return (
            <div key={level}>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                {level === "Currently Learning" ? "Currently learning" : level}
              </p>
              <div className="flex flex-wrap gap-2">
                {levelSkills.map((skill) => (
                  <span
                    key={skill.name}
                    title={skill.note ? `${skill.level} — ${skill.note}` : skill.level}
                    className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium ${levelClasses[skill.level]}`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}
