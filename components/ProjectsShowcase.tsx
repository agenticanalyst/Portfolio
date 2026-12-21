import Link from "next/link";
import { allProjects, featuredProjects } from "@/content/projects";
import { ArrowRightIcon } from "./Icons";
import { ProjectCard } from "./ProjectCard";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function ProjectsShowcase() {
  if (featuredProjects.length === 0) return null;

  return (
    <Section id="projects" className="bg-surface">
      <SectionHeading
        eyebrow="04 / Featured Projects"
        title="Selected Case Studies"
        description="Verified projects audited against the agenticanalyst GitHub repositories, covering data pipelines, machine learning, analytics, and full-stack software."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <p className="text-xs text-ink-muted">
          Showing {featuredProjects.length} featured case studies out of{" "}
          {allProjects.length} verified repositories.
        </p>

        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-lg border border-accent bg-accent-soft px-4 py-2 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-white"
        >
          <span>View all projects ({allProjects.length})</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
    </Section>
  );
}
