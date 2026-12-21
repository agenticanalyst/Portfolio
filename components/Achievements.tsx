import { achievementsData } from "@/content/achievements";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function Achievements() {
  const verifiedAchievements = achievementsData.filter((item) => item.verified);
  if (verifiedAchievements.length === 0) {
    return null;
  }

  return (
    <Section id="achievements" className="bg-surface-subtle">
      <SectionHeading eyebrow="Achievements" title="Verified Achievements" />
      <div className="grid gap-4 md:grid-cols-2">
        {verifiedAchievements.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-line bg-surface p-5"
          >
            <span className="font-mono text-xs text-accent">{item.date}</span>
            <h3 className="mt-1 font-serif text-lg font-semibold text-ink">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-ink-muted">{item.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
