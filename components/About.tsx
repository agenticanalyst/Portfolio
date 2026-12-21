import { profileData } from "@/content/profile";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function About() {
  if (!profileData.verified) return null;

  return (
    <Section id="about" className="bg-surface-subtle">
      <SectionHeading
        eyebrow="01 / About Me"
        title="Analytical Rigor & Practical Software"
        description="Grounded across two complementary tracks: Data Science and Software Engineering."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          {profileData.aboutParagraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="max-w-[65ch] text-sm leading-relaxed text-ink sm:text-[15.5px]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <aside className="space-y-3 lg:col-span-4">
          <div className="rounded-xl border border-line bg-surface p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
              Focus Tracks
            </p>
            <div className="mt-3 space-y-2.5">
              <div className="rounded-lg border border-line bg-surface-subtle p-3.5">
                <span className="font-mono text-[11px] text-accent">01</span>
                <p className="mt-0.5 text-sm font-semibold text-ink">
                  DATA SCIENCE
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  Data cleaning, SQL analytics, predictive ML, PySpark pipelines,
                  RAG &amp; agentic orchestration.
                </p>
              </div>
              <div className="rounded-lg border border-line bg-surface-subtle p-3.5">
                <span className="font-mono text-[11px] text-accent">02</span>
                <p className="mt-0.5 text-sm font-semibold text-ink">
                  SOFTWARE ENGINEERING
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  FastAPI &amp; Django REST APIs, relational databases, JWT
                  authentication, React &amp; Next.js interfaces.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </Section>
  );
}
