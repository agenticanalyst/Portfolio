import Link from "next/link";
import type { ProjectCaseStudy } from "@/content/schema";
import { getAdjacentProjects } from "@/content/projects";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from "./Icons";

export function ProjectDetails({ project }: { project: ProjectCaseStudy }) {
  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <div className="bg-bg px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
      <article className="mx-auto w-full max-w-[1120px]">
        <div className="flex items-center justify-between border-b border-line pb-5">
          <Link href="/#projects" className="inline-flex items-center gap-2 text-xs font-medium text-ink-muted hover:text-ink">
            <ArrowLeftIcon className="h-4 w-4" /> Back to projects
          </Link>
          {project.featured ? (
            <span className="rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
              Featured
            </span>
          ) : null}
        </div>

        <header className="grid gap-8 py-12 md:grid-cols-[minmax(0,1fr)_280px] md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{project.subtitle}</p>
            <h1 className="mt-4 max-w-4xl font-serif text-[clamp(3rem,7vw,6.5rem)] leading-[0.92] tracking-[-0.045em] text-ink">
              {project.title}
            </h1>
            <p className="mt-6 max-w-[68ch] text-base leading-relaxed text-ink-muted sm:text-lg">
              {project.shortDescription}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            {project.repoUrl ? (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-medium text-white hover:bg-accent-hover">
                <GitHubIcon className="h-4 w-4" /> Repository
              </a>
            ) : null}
            {project.liveDemoUrl ? (
              <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-xs font-medium text-ink hover:border-accent">
                Live demo <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        </header>

        {project.dataAndScopeNote ? (
          <aside className="mb-12 border-y border-accent/20 bg-accent-soft px-5 py-5 text-sm leading-relaxed text-ink sm:px-7">
            <strong>Scope:</strong> {project.dataAndScopeNote}
          </aside>
        ) : null}

        {project.architecture?.layers?.length ? (
          <section className="mb-14" aria-label="Project architecture">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Architecture</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink">{project.title} system map</h2>
            <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
              {project.architecture.layers.map((layer, index) => (
                <div key={layer.name} className="min-h-44 bg-surface p-5">
                  <span className="font-mono text-[10px] text-accent">0{index + 1}</span>
                  <h3 className="mt-2 text-sm font-semibold text-ink">{layer.name}</h3>
                  <p className="mt-3 text-xs leading-relaxed text-ink-muted">{layer.description}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside>
            <div className="lg:sticky lg:top-24">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">Technology stack</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span key={tech} className="rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[10px] text-ink-muted">{tech}</span>
                ))}
              </div>
              <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">Career tracks</p>
              <div className="mt-3 space-y-2">
                {project.tracks.map((track) => (
                  <span key={track} className="block border-l-2 border-accent pl-3 text-xs font-medium text-ink">
                    {track === "data-science" ? "Data Science" : "Software Engineering"}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          <div className="space-y-12">
            {project.overview ? <DetailSection title="Project overview" content={project.overview} /> : null}
            {project.problemStatement ? <DetailSection title="Problem" content={project.problemStatement} /> : null}
            {project.objectives?.length ? <ListSection title="Objectives" items={project.objectives} /> : null}
            {project.proposedSolution ? <DetailSection title="Solution" content={project.proposedSolution} /> : null}

            {project.workflow?.length ? <ListSection title="Workflow" items={project.workflow} ordered /> : null}
            {project.dataset ? (
              <section>
                <h2 className="section-heading">Data scope</h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">{project.dataset.summary}</p>
                {project.dataset.details?.length ? <ListItems items={project.dataset.details} /> : null}
              </section>
            ) : null}
            {project.dataProcessing?.length ? <ListSection title="Data processing" items={project.dataProcessing} /> : null}
            {project.implementation?.length ? <ListSection title="Implementation" items={project.implementation} /> : null}
            {project.modelDevelopment?.length ? <ListSection title="Model development" items={project.modelDevelopment} /> : null}
            {project.modelEvaluation ? <DetailSection title="Evaluation" content={project.modelEvaluation} /> : null}

            {project.databaseDesign ? (
              <section>
                <h2 className="section-heading">Database design</h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">{project.databaseDesign.summary}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {project.databaseDesign.tables.map((table) => (
                    <div key={table.name} className="rounded-xl border border-line p-4">
                      <h3 className="text-sm font-semibold text-ink">{table.name}</h3>
                      <p className="mt-2 font-mono text-[10px] text-accent">{table.columns.join(" · ")}</p>
                      <p className="mt-3 text-xs leading-relaxed text-ink-muted">{table.purpose}</p>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {project.apiDocumentation ? (
              <section>
                <h2 className="section-heading">API documentation</h2>
                <p className="mt-4 text-sm text-ink-muted">{project.apiDocumentation.summary}</p>
                <div className="mt-5 space-y-2">
                  {project.apiDocumentation.endpoints.map((endpoint) => (
                    <div key={`${endpoint.method}-${endpoint.path}`} className="grid gap-2 rounded-lg border border-line p-3 sm:grid-cols-[70px_180px_1fr] sm:items-center">
                      <span className="font-mono text-[10px] font-semibold text-accent">{endpoint.method}</span>
                      <code className="text-xs text-ink">{endpoint.path}</code>
                      <span className="text-xs text-ink-muted">{endpoint.purpose}</span>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {project.results ? (
              <section>
                <h2 className="section-heading">Verified results</h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">{project.results.summary}</p>
                {project.results.metrics?.length ? (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {project.results.metrics.map((metric) => (
                      <div key={metric.label} className="border-t border-line py-4">
                        <p className="text-xs font-semibold text-ink">{metric.label}</p>
                        <p className="mt-1 font-serif text-xl text-accent">{metric.value}</p>
                        {metric.context ? <p className="mt-2 text-xs leading-relaxed text-ink-muted">{metric.context}</p> : null}
                      </div>
                    ))}
                  </div>
                ) : null}
              </section>
            ) : null}
            {project.challenges?.length ? <ListSection title="Challenges" items={project.challenges} /> : null}
            {project.solutions?.length ? <ListSection title="Solutions" items={project.solutions} /> : null}
            {project.limitations?.length ? <ListSection title="Limitations" items={project.limitations} /> : null}
            {project.futureScope?.length ? <ListSection title="Future scope" items={project.futureScope} /> : null}
          </div>
        </div>

        {(previous || next) ? (
          <nav aria-label="Adjacent projects" className="mt-16 grid border-y border-line md:grid-cols-2">
            {previous ? (
              <Link href={`/projects/${previous.slug}`} className="group border-b border-line py-6 md:border-b-0 md:border-r md:pr-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">Previous</span>
                <p className="mt-2 font-serif text-xl font-semibold text-ink group-hover:text-accent">{previous.title}</p>
              </Link>
            ) : <div />}
            {next ? (
              <Link href={`/projects/${next.slug}`} className="group flex flex-col items-end py-6 text-right md:pl-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">Next</span>
                <p className="mt-2 flex items-center gap-2 font-serif text-xl font-semibold text-ink group-hover:text-accent">{next.title}<ArrowRightIcon className="h-4 w-4" /></p>
              </Link>
            ) : null}
          </nav>
        ) : null}
      </article>
    </div>
  );
}

function DetailSection({ title, content }: { title: string; content: string }) {
  return (
    <section>
      <h2 className="section-heading">{title}</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-[15px]">{content}</p>
    </section>
  );
}

function ListSection({ title, items, ordered = false }: { title: string; items: string[]; ordered?: boolean }) {
  if (!items.length) return null;
  return (
    <section>
      <h2 className="section-heading">{title}</h2>
      {ordered ? (
        <ol className="mt-5 space-y-3">
          {items.map((item, index) => (
            <li key={item} className="grid grid-cols-[32px_1fr] gap-3 border-t border-line pt-3 text-sm leading-relaxed text-ink-muted">
              <span className="font-mono text-[10px] text-accent">{String(index + 1).padStart(2, "0")}</span>
              <span>{item.replace(/^\d+\.\s*/, "")}</span>
            </li>
          ))}
        </ol>
      ) : <ListItems items={items} />}
    </section>
  );
}

function ListItems({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
