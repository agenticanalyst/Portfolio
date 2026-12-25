"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
  const cursorRef = useRef<HTMLDivElement>(null);

  const visible = useMemo(() => {
    const source = showFeatured ? featuredProjects : allProjects;
    return track === "all" ? source : source.filter((project) => project.tracks.includes(track));
  }, [showFeatured, track]);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const cursorCleanups: Array<() => void> = [];
      const cards = gsap.utils.toArray<HTMLElement>(".project-stack-card");

      if (finePointer.matches) {
        const cursor = cursorRef.current;

        cards.forEach((card) => {
          const enter = () => {
            gsap.to(cursor, { opacity: 1, scale: 1, duration: 0.18, overwrite: true });
          };
          const leave = () => {
            gsap.to(cursor, { opacity: 0, scale: 0.75, duration: 0.18, overwrite: true });
          };
          const move = (event: MouseEvent) => {
            gsap.to(cursor, {
              x: event.clientX,
              y: event.clientY,
              duration: 0.28,
              ease: "power2.out",
              overwrite: true,
            });
          };
          card.addEventListener("mouseenter", enter);
          card.addEventListener("mouseleave", leave);
          card.addEventListener("mousemove", move);
          cursorCleanups.push(() => {
            card.removeEventListener("mouseenter", enter);
            card.removeEventListener("mouseleave", leave);
            card.removeEventListener("mousemove", move);
          });
        });
      }

      if (!reducedMotion.matches && window.innerWidth >= 768) {
        cards.forEach((card, index) => {
          if (index === cards.length - 1) return;
          gsap.to(card, {
            scale: 0.96,
            opacity: 0.82,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 120px",
              endTrigger: cards[index + 1],
              end: "top 120px",
              scrub: 0.8,
            },
          });
        });
      }

      return () => cursorCleanups.forEach((cleanup) => cleanup());
    },
    { scope: rootRef, dependencies: [visible] }
  );

  return (
    <section ref={rootRef} id="projects" className="border-t border-line bg-surface-subtle px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="view-cursor pointer-events-none fixed left-0 top-0 z-[120] hidden h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#5B8CFF] text-xs font-semibold text-[#EEF1F7] opacity-0 scale-75 lg:flex"
      >
        View
      </div>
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

      <div className="project-stack-list space-y-6">
        {visible.map((project) => (
          <div key={project.slug} className="project-stack-card md:sticky md:top-24">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: ProjectCaseStudy }) {
  const thumbnail = thumbnailBySlug[project.slug] ?? "/projects/portfolio-website.svg";

  return (
    <article className="group flex min-h-[440px] flex-col overflow-hidden border border-[#222B3D] bg-[#121826] sm:min-h-[520px] lg:min-h-[560px]">
      <Link href={`/projects/${project.slug}`} className="relative block aspect-[16/7] overflow-hidden border-b border-[#222B3D] bg-[#0F1420]">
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
