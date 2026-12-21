import Link from "next/link";
import type { CareerTrackId, ProjectCaseStudy } from "@/content/schema";
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from "./Icons";

const trackLabels: Record<CareerTrackId, string> = {
  "data-science": "Data Science",
  "software-engineering": "Software Engineering",
};

interface ProjectCardProps {
  project: ProjectCaseStudy;
}

export function ProjectCard({ project }: ProjectCardProps) {
  if (!project.verified) return null;

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {project.tracks.map((track) => (
              <span
                key={track}
                className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-medium text-accent"
              >
                {trackLabels[track]}
              </span>
            ))}
          </div>

          {project.featured ? (
            <span className="font-mono text-[11px] text-ink-muted">
              Featured
            </span>
          ) : null}
        </div>

        <h3 className="font-serif text-xl font-semibold tracking-tight text-ink">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-1 text-xs font-medium text-ink-muted">
          {project.subtitle}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          {project.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded border border-line bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-ink-muted"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 6 ? (
            <span className="rounded border border-line bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-ink-muted">
              +{project.techStack.length - 6}
            </span>
          ) : null}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-colors hover:text-accent-hover"
        >
          <span>Read Case Study</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>

        <div className="flex items-center gap-3">
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : project.repoNote ? (
            <span className="font-mono text-[11px] text-ink-muted">
              {project.repoNote}
            </span>
          ) : null}

          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
            >
              <span>Live Demo</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
