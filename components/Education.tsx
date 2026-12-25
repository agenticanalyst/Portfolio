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
          <article key={edu.id} className="grid gap-8 border-y border-line py-7 md:grid-cols-[minmax(0,1fr)_220px]">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-accent">
                  <GraduationCapIcon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                    {edu.degree}, {edu.field}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-ink">
                    {edu.institution}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    University: {edu.university}
                  </p>
                </div>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-4 border-t border-line pt-5 md:grid-cols-1">
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">Duration</dt>
                <dd className="mt-1 font-serif text-lg font-semibold text-ink">{edu.duration}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">CGPA</dt>
                <dd className="mt-1 font-serif text-lg font-semibold text-accent">{edu.cgpa}</dd>
              </div>
              <div className="col-span-2 md:col-span-1">
                <dt className="sr-only">Location</dt>
                <dd className="inline-flex items-center gap-1 text-xs text-ink-muted">
                  <MapPinIcon className="h-3.5 w-3.5 text-accent" />
                  {edu.location}
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </Section>
  );
}
