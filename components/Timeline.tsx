"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import type { ExperienceEntry } from "@/content/schema";
import { ArrowRightIcon } from "./Icons";

interface TimelineProps {
  entries: ExperienceEntry[];
}

export function Timeline({ entries }: TimelineProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const verifiedEntries = entries.filter((entry) => entry.verified);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.registerPlugin(ScrollTrigger);
      gsap.fromTo(
        ".timeline-motion-progress",
        { scaleY: 0, transformOrigin: "top" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 78%",
            end: "bottom 55%",
            scrub: 0.7,
          },
        }
      );
    },
    { scope: rootRef }
  );

  if (verifiedEntries.length === 0) return null;

  return (
    <div ref={rootRef} className="relative space-y-5 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:hidden before:w-px before:bg-line md:before:block">
      <span aria-hidden="true" className="timeline-motion-progress absolute top-2 bottom-2 left-[15px] hidden w-px bg-accent md:block" />
      {verifiedEntries.map((entry) => (
        <article key={entry.id} className="relative md:pl-11">
          <span
            aria-hidden="true"
            className="absolute top-6 left-[10px] hidden h-3 w-3 rounded-full border-2 border-accent bg-surface md:block"
          />

          <div className="rounded-xl border border-line bg-surface p-6">
            <div className="flex flex-col justify-between gap-3 border-b border-line pb-4 sm:flex-row sm:items-start">
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink">
                  {entry.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-accent">
                  {entry.organization}
                  {entry.location ? ` · ${entry.location}` : ""}
                </p>
              </div>

              <span className="shrink-0 self-start rounded-md border border-line bg-surface-subtle px-3 py-1 font-mono text-xs text-ink">
                {entry.duration}
              </span>
            </div>

            {entry.bullets && entry.bullets.length > 0 ? (
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-muted">
                {entry.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-ink-muted">
                {entry.summary}
              </p>
            )}

            {entry.linkedProjects && entry.linkedProjects.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-3">
                {entry.linkedProjects.map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`/projects/${proj.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover"
                  >
                    <span>{proj.title}</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            ) : null}

            {entry.tools.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
                {entry.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded border border-line bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] text-ink"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
