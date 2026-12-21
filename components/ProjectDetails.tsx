import Link from "next/link";
import type { ProjectCaseStudy } from "@/content/schema";
import { ArrowLeftIcon, ArrowUpRightIcon, GitHubIcon } from "./Icons";

export function ProjectDetails({ project }: { project: ProjectCaseStudy }) {
  return (
    <div className="px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <article className="mx-auto w-full max-w-[1120px] rounded-2xl border border-line bg-surface px-5 py-8 sm:px-10 sm:py-12 lg:px-14">
        <div className="flex items-center justify-between border-b border-line pb-4">
          <Link href="/#projects" className="inline-flex items-center gap-2 text-xs font-medium text-ink-muted hover:text-ink">
            <ArrowLeftIcon className="h-4 w-4" /> Back to projects
          </Link>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
            Verified case study
          </span>
        </div>

        <header className="py-10">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{project.subtitle}</p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">{project.title}</h1>
          <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-ink-muted">{project.shortDescription}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.repoUrl ? (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-xs font-medium text-white hover:bg-accent-hover">
                <GitHubIcon className="h-4 w-4" /> Repository
              </a>
            ) : null}
            {project.liveDemoUrl ? (
              <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-2 text-xs font-medium text-ink hover:border-accent">
                Live demo <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        </header>

        {project.dataAndScopeNote ? (
          <div className="mb-10 rounded-lg border border-accent/20 bg-accent-soft px-5 py-4 text-sm leading-relaxed text-ink">
            <strong className="font-semibold">Scope note:</strong> {project.dataAndScopeNote}
          </div>
        ) : null}

        <section className="mb-10 overflow-hidden rounded-xl border border-line bg-surface-subtle p-5 sm:p-7" aria-label="Project architecture diagram">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">Project architecture</p>
          <h2 className="mt-2 font-serif text-xl font-semibold text-ink">{project.title} system map</h2>
          {project.architecture?.layers?.length ? (
            <div className="mt-6 grid items-stretch gap-3 md:grid-cols-3">
              {project.architecture.layers.map((layer, index) => (
                <div key={layer.name} className="relative rounded-lg border border-line bg-surface p-4">
                  {index < project.architecture!.layers.length - 1 ? (
                    <span aria-hidden="true" className="absolute top-1/2 -right-3 hidden h-px w-6 bg-accent/50 md:block" />
                  ) : null}
                  <span className="font-mono text-[10px] text-accent">0{index + 1}</span>
                  <h3 className="mt-1 text-sm font-semibold text-ink">{layer.name}</h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-ink-muted">{layer.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-lg border border-dashed border-line bg-surface p-5 text-sm text-ink-muted">
              TODO: Architecture diagram details are not available until repository documentation is verified.
            </div>
          )}
        </section>

        <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside>
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">Technology stack</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span key={tech} className="rounded-md border border-line bg-surface-subtle px-2.5 py-1 font-mono text-[10px] text-ink-muted">{tech}</span>
                ))}
              </div>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">Career tracks</p>
              <div className="mt-3 space-y-2">
                {project.tracks.map((track) => (
                  <span key={track} className="block rounded-md border border-line px-3 py-2 text-xs font-medium text-ink">
                    {track === "data-science" ? "Data Science" : "Software Engineering"}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          <div className="space-y-12">
            <DetailSection title="Project overview" content={project.overview} />
            <DetailSection
              title="Problem"
              content={project.problemStatement ?? "TODO: A verified problem statement is not available in the repository evidence."}
            />
            <DetailSection
              title="Data"
              content={project.dataset?.summary ?? "TODO: Dataset or source-data details are not available in the verified repository evidence."}
            />
            {(project.workflow || project.dataProcessing || project.implementation || project.modelDevelopment) ? (
              <ListSection
                title="Method"
                items={[
                  ...(project.workflow ?? []),
                  ...(project.dataProcessing ?? []),
                  ...(project.implementation ?? []),
                  ...(project.modelDevelopment ?? []),
                ]}
              />
            ) : (
              <DetailSection
                title="Method"
                content="TODO: The repository method should be reviewed and summarized without inventing implementation details."
              />
            )}
            <DetailSection
              title="Result"
              content={project.results?.summary ?? "TODO: No benchmark, accuracy, or measured outcome is published in the verified repository evidence."}
            />
            <ListSection
              title="Limitations"
              items={project.limitations ?? ["TODO: Repository limitations should be reviewed and documented before publication."]}
            />
            {project.problemStatement ? <DetailSection title="Problem statement" content={project.problemStatement} /> : null}
            {project.objectives ? <ListSection title="Objectives" items={project.objectives} /> : null}
            {project.proposedSolution ? <DetailSection title="Solution" content={project.proposedSolution} /> : null}

            {project.architecture ? (
              <section>
                <h2 className="section-heading">Architecture</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{project.architecture.summary}</p>
                <div className="mt-5 space-y-3">
                  {project.architecture.layers.map((layer) => (
                    <div key={layer.name} className="rounded-lg border border-line p-4">
                      <h3 className="text-sm font-semibold text-ink">{layer.name}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-ink-muted">{layer.description}</p>
                      <p className="mt-3 font-mono text-[10px] text-accent">{layer.components.join(" · ")}</p>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {project.workflow ? <ListSection title="Workflow" items={project.workflow} ordered /> : null}
            {project.dataset ? (
              <section>
                <h2 className="section-heading">Dataset</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{project.dataset.summary}</p>
                <ListItems items={project.dataset.details} />
              </section>
            ) : null}
            {project.dataProcessing ? <ListSection title="Data processing" items={project.dataProcessing} /> : null}
            {project.implementation ? <ListSection title="Implementation" items={project.implementation} /> : null}
            {project.modelDevelopment ? <ListSection title="Model development" items={project.modelDevelopment} /> : null}
            {project.modelEvaluation ? <DetailSection title="Evaluation" content={project.modelEvaluation} /> : null}

            {project.databaseDesign ? (
              <section>
                <h2 className="section-heading">Database design</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{project.databaseDesign.summary}</p>
                <div className="mt-4 space-y-3">
                  {project.databaseDesign.tables.map((table) => (
                    <div key={table.name} className="rounded-lg border border-line p-4">
                      <h3 className="text-sm font-semibold text-ink">{table.name}</h3>
                      <p className="mt-1 font-mono text-[10px] text-accent">{table.columns.join(" · ")}</p>
                      <p className="mt-2 text-xs text-ink-muted">{table.purpose}</p>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {project.apiDocumentation ? (
              <section>
                <h2 className="section-heading">API documentation</h2>
                <p className="mt-3 text-sm text-ink-muted">{project.apiDocumentation.summary}</p>
                <div className="mt-4 space-y-2">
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

            {project.screenshots ? <ListSection title="Screenshots" items={project.screenshots.map((item) => item.caption ?? item.alt)} /> : null}
            {project.results ? (
              <section>
                <h2 className="section-heading">Verified results</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{project.results.summary}</p>
                {project.results.metrics ? (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {project.results.metrics.map((metric) => (
                      <div key={metric.label} className="rounded-lg border border-line p-4">
                        <p className="text-xs font-semibold text-ink">{metric.label}</p>
                        <p className="mt-1 font-serif text-lg text-accent">{metric.value}</p>
                        {metric.context ? <p className="mt-2 text-xs text-ink-muted">{metric.context}</p> : null}
                      </div>
                    ))}
                  </div>
                ) : null}
              </section>
            ) : null}
            {project.challenges ? <ListSection title="Challenges" items={project.challenges} /> : null}
            {project.solutions ? <ListSection title="Solutions" items={project.solutions} /> : null}
            {project.limitations ? <ListSection title="Limitations" items={project.limitations} /> : null}
            {project.futureScope ? <ListSection title="Future improvements" items={project.futureScope} /> : null}
          </div>
        </div>
      </article>
    </div>
  );
}

function DetailSection({ title, content }: { title: string; content: string }) {
  return (
    <section>
      <h2 className="section-heading">{title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">{content}</p>
    </section>
  );
}

function ListSection({ title, items, ordered = false }: { title: string; items: string[]; ordered?: boolean }) {
  return (
    <section>
      <h2 className="section-heading">{title}</h2>
      {ordered ? <ol className="mt-4 space-y-3">{items.map((item) => <li key={item} className="rounded-lg border border-line px-4 py-3 text-sm text-ink-muted">{item}</li>)}</ol> : <ListItems items={items} />}
    </section>
  );
}

function ListItems({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{item}
        </li>
      ))}
    </ul>
  );
}
