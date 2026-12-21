import { personalInfo } from "@/data/personal";
import {
  AlertCircleIcon,
  ArrowUpRightIcon,
  DownloadIcon,
  FileTextIcon,
} from "./Icons";
import { SectionHeader } from "./SectionHeader";

interface ResumeProps {
  resumeAvailable: boolean;
}

export function Resume({ resumeAvailable }: ResumeProps) {
  return (
    <section
      id="resume"
      className="border-t border-border bg-surface-muted px-6 py-16 sm:px-10 sm:py-20 lg:px-14"
    >
      <SectionHeader
        index="10 / Resume Download"
        title="Curriculum Vitae"
        description="Download or inspect my resume in PDF format for Software Engineering, Data Science, AI Engineering, and Full Stack internship evaluations."
      />

      <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-muted text-accent">
              <FileTextIcon className="h-6 w-6" />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground">
                {personalInfo.name} — Curriculum Vitae (PDF)
              </h3>
              <p className="mt-1 text-sm text-secondary">
                {personalInfo.academicSubtitle} · {personalInfo.location}
              </p>
            </div>
          </div>

          {resumeAvailable ? (
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={personalInfo.resumePath}
                download="Saurabh_Sen_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                <DownloadIcon className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
              <a
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-muted px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                <span>Open in New Tab</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-border bg-surface-muted px-4 py-2.5 text-sm font-medium text-secondary">
                <DownloadIcon className="h-4 w-4" />
                <span>PDF Pending Upload</span>
              </span>
            </div>
          )}
        </div>

        {!resumeAvailable ? (
          <div className="mt-6 flex items-start gap-3 rounded-lg border border-dashed border-border bg-surface-muted p-4 text-xs leading-relaxed text-secondary">
            <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <div>
              <p className="font-medium text-foreground">
                Resume PDF Placeholder
              </p>
              <p className="mt-1">
                Place your PDF at{" "}
                <code className="rounded bg-surface px-1 py-0.5 font-mono text-accent">
                  public/resume/Saurabh_Sen_Resume.pdf
                </code>{" "}
                to activate direct downloads across the portfolio.
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
