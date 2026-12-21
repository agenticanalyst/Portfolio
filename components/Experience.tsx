import { experienceData } from "@/content/experience";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { Timeline } from "./Timeline";

export function Experience() {
  const verified = experienceData.filter((item) => item.verified);
  if (verified.length === 0) return null;

  return (
    <Section id="experience" className="bg-surface-subtle">
      <SectionHeading
        eyebrow="05 / Experience"
        title="Internship Experience"
        description="Verified internship roles and project contributions."
      />
      <Timeline entries={verified} />
    </Section>
  );
}
