"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { allProjects, featuredProjects } from "@/content/projects";
import type { ProjectCaseStudy } from "@/content/schema";
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from "./Icons";
import { SectionHeader } from "./SectionHeader";

const thumbnailBySlug: Record<string, string> = {
  "healthcare-demand-forecasting": "/projects/hospitalops-ai.svg",
  "banking-credit-risk": "/projects/bankrisk-ai.svg",
  "quickbite-delivery-analytics": "/projects/quickbite-data-analytics.svg",
  "freshcart-analytics": "/projects/freshcart-data-analytics.svg",
  "ai-saas-dashboard": "/projects/ai-saas-dashboard.svg",
  "ai-research-assistant": "/projects/ai-research-assistant.svg",
  "smart-student-success-predictor": "/projects/smart-student-success-predictor.svg",
  "customer-churn-analysis": "/projects/customer-churn-analysis.svg",
  "business-listing-dashboard": "/projects/business-listing-dashboard.svg",
  "customer-shopping-behavior": "/projects/customer-shopping-behavior.svg",
  "resolve-ai": "/projects/resolve-ai.svg",
  "portfolio-website": "/projects/portfolio-website.svg",
};

const outcomeBySlug: Record<string, string> = {
  "freshcart-analytics": "Cleaned 2,657 records to 2,577 and reconciled retail revenue and profit.",
  "quickbite-delivery-analytics": "Analyzed 14,673 orders across delivery time, cancellations, and retention.",
  "banking-credit-risk": "Built a synthetic credit-risk prototype with FastAPI, Random Forest, and a React dashboard.",
  "healthcare-demand-forecasting": "Completed the Yuva Intern hospital forecasting project using R, RStudio, and ggplot2.",
  "ai-saas-dashboard": "Built a full-stack SaaS workspace with Django REST, React, PostgreSQL, Redis, and Docker.",
  "ai-research-assistant": "Built an n8n research agent with Groq, memory, calculator, Wikipedia, and HTTP tools.",
  "resolve-ai": "Public agentic complaint-management project; implementation details require repository documentation.",
  "portfolio-website": "Built a Next.js portfolio with verified case studies, SEO, resume downloads, and a protected contact API.",
};

export function Projects() {
  const [track, setTrack] = useState<"all" | "data-science" | "software-engineering">("all");
  const [showFeatured, setShowFeatured] = useState(true);
  const rootRef = useRef<HTMLElement>(null);

  const visible = useMemo(() => {
    const source = showFeatured ? featuredProjects : allProjects;
    return track === "all" ? source : source.filter((project) => project.tracks.includes(track));
  }, [showFeatured, track]);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const cleanups: Array<() => void> = [];
      gsap.utils.toArray<HTMLElement>(".project-motion-card").forEach((card) => {
        const image = card.querySelector<HTMLElement>("img");
        const enter = () => {
          gsap.to(card, { y: -5, duration: 0.28, ease: "power2.out", overwrite: true });
          if (image) gsap.to(image, { scale: 1.035, duration: 0.35, ease: "power2.out", overwrite: true });
        };
        const leave = () => {
          gsap.to(card, { y: 0, duration: 0.28, ease: "power2.out", overwrite: true });
          if (image) gsap.to(image, { scale: 1, duration: 0.35, ease: "power2.out", overwrite: true });
        };
        card.addEventListener("mouseenter", enter);
        card.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          card.removeEventListener("mouseenter", enter);
          card.removeEventListener("mouseleave", leave);
        });
      });

      return () => cleanups.forEach((cleanup) => cleanup());
    },
    { scope: rootRef, dependencies: [visible] }
  );

  return (
    <section ref={rootRef} id="projects" className="border-t border-line bg-surface-subtle px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
      <SectionHeader
        index="04 / Featured Projects"
        title="Selected Work"
        description="Verified repositories with documented scope, architecture, limitations, and reproducible engineering decisions."
      />

      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by career track">
          {([
            ["all", "All Work"],
            ["data-science", "Data Science"],
            ["software-engineering", "Software Engineering"],
          ] as const).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setTrack(value)}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
                track === value
                  ? "border-accent bg-accent text-white"
                  : "border-line bg-surface text-ink-muted hover:border-accent/50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setShowFeatured((value) => !value)}
          className="rounded-md border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted hover:border-accent/50"
        >
          {showFeatured ? "View Complete Library" : "View Featured Work"}
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: ProjectCaseStudy }) {
  const thumbnail = thumbnailBySlug[project.slug] ?? "/projects/portfolio-website.svg";

  return (
    <article className="project-motion-card group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-accent/50">
      <Link href={`/projects/${project.slug}`} className="relative block aspect-[500/210] overflow-hidden border-b border-line bg-surface-subtle">
        <Image
          src={thumbnail}
          alt={`${project.title} project preview`}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 360px"
          className="object-contain bg-surface-subtle transition-transform duration-300 group-hover:scale-[1.015]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-accent">
            {project.tracks.includes("data-science") ? "Data Science" : "Software Engineering"}
          </span>
          {project.featured ? (
            <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent">Featured</span>
          ) : null}
        </div>
        <h3 className="mt-3 font-serif text-xl font-semibold leading-tight text-ink">
          <Link href={`/projects/${project.slug}`} className="hover:text-accent">{project.title}</Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
          {outcomeBySlug[project.slug] ?? project.shortDescription}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 5).map((tech) => (
            <span key={tech} className="rounded-md border border-line bg-surface-subtle px-2 py-1 font-mono text-[10px] text-ink-muted">{tech}</span>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
            <span>Read case study</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
          {project.repoUrl ? (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-ink">
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>Repository</span>
            </a>
          ) : project.liveDemoUrl ? (
            <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-ink-muted">
              Live <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
