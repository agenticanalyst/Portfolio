import { profileData } from "@/content/profile";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function About() {
  if (!profileData.verified) return null;

  return (
    <Section id="about" className="bg-surface-subtle">
      <SectionHeading
        eyebrow="01 / About Me"
        title="Data, clarity, and practical systems"
        description="Two complementary tracks, one evidence-led way of working."
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-5">
          {profileData.aboutParagraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="max-w-[68ch] text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
          <div className="border-t border-line pt-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent">Beyond the work</p>
            <div className="flex flex-wrap gap-2">
              {profileData.beyondCoding.tags.map((interest) => (
                <span key={interest} className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-ink-muted">
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>

        <aside className="border-l-0 border-line lg:border-l lg:pl-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">My method</p>
          <ol className="mt-5 space-y-0">
            {[
              ["01", "Audit", "Inspect data quality and source limitations."],
              ["02", "Assume", "Document assumptions before building."],
              ["03", "Test", "Validate models and software with evidence."],
              ["04", "Explain", "State results and limitations clearly."],
            ].map(([number, title, detail]) => (
              <li key={number} className="grid grid-cols-[36px_1fr] gap-3 border-t border-line py-4">
                <span className="font-mono text-xs text-accent">{number}</span>
                <div>
                  <p className="text-sm font-semibold text-ink">{title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </Section>
  );
}
