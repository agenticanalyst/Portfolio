import { profileData } from "@/content/profile";
import { GraduationCapIcon, MapPinIcon } from "./Icons";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  const verifiedEducation = profileData.education.filter((e) => e.verified);
  if (verifiedEducation.length === 0) return null;

  return (
    <Section id="education" className="bg-surface">
      <SectionHeading
        eyebrow="02 / Education"
        title="Academic Background"
      />

      <div className="space-y-4">
        {verifiedEducation.map((edu) => (
          <article
            key={edu.id}
            className="rounded-xl border border-line bg-surface-subtle p-6 sm:p-7"
          >
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-accent">
                  <GraduationCapIcon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-ink">
                    {edu.degree}, {edu.field}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {edu.institution}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    University: {edu.university}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start gap-1.5 text-xs md:items-end">
                <span className="rounded-md border border-line bg-surface px-3 py-1 font-mono font-medium text-ink">
                  {edu.duration}
                </span>
                <span className="font-mono font-medium text-accent">
                  Current CGPA: {edu.cgpa}
                </span>
                <span className="inline-flex items-center gap-1 text-ink-muted">
                  <MapPinIcon className="h-3.5 w-3.5 text-accent" />
                  {edu.location}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
