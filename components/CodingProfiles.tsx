"use client";

import { useEffect, useState } from "react";
import { codingProfilesConfig } from "@/content/coding-profiles";
import { ArrowUpRightIcon, GitHubIcon } from "./Icons";
import { SectionHeader } from "./SectionHeader";

interface GitHubRepo {
  name: string;
  description: string;
  language: string | null;
  updatedAt: string;
  htmlUrl: string;
  caseStudySlug?: string;
}

interface CodingPayload {
  github: {
    source: "live" | "fallback";
    username: string;
    profileUrl: string;
    repositories: GitHubRepo[];
  };
  leetcodeUrl: string | null;
}

export function CodingProfiles() {
  const [data, setData] = useState<CodingPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/coding-profiles")
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((payload: CodingPayload) => {
        if (active) {
          setData(payload);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setFetchError(true);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const repositories = data?.github.repositories ?? [];

  return (
    <section id="coding-profiles" className="border-t border-line bg-surface px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
      <SectionHeader
        index="07 / Coding Profiles"
        title="Code & Open Repositories"
        description="Public engineering work and verified project repositories. No competitive-programming statistics are shown until a profile is available."
      />
      <div className="grid gap-5">
        {loading ? (
          <p className="rounded-xl border border-line bg-surface-subtle p-5 text-sm text-ink-muted">Loading public GitHub repositories...</p>
        ) : fetchError ? (
          <p className="rounded-xl border border-line bg-surface-subtle p-5 text-sm text-ink-muted">Public GitHub repositories could not be loaded. You can open the verified profile directly.</p>
        ) : null}
        <article className="rounded-xl border border-line bg-surface-subtle p-6">
          <div className="flex items-start justify-between border-b border-line pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-accent"><GitHubIcon className="h-5 w-5" /></div>
              <div>
                <h3 className="text-sm font-semibold text-ink">GitHub</h3>
                <p className="mt-0.5 font-mono text-[11px] text-ink-muted">@{codingProfilesConfig.github.username}</p>
              </div>
            </div>
            <a href={codingProfilesConfig.github.profileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-accent">
              Open profile <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {repositories.map((repo) => (
              <a key={repo.name} href={repo.htmlUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-line bg-surface p-4 hover:border-accent/50">
                <div className="flex items-start justify-between gap-3">
                  <h4 className="text-xs font-semibold text-ink">{repo.name}</h4>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-muted">{repo.description}</p>
                <p className="mt-3 font-mono text-[10px] text-accent">{repo.language ?? "Mixed"} · Updated {repo.updatedAt}</p>
              </a>
            ))}
          </div>
        </article>

        {codingProfilesConfig.leetcodeUrl ? (
          <article className="rounded-xl border border-line bg-surface-subtle p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">Source: public profile link</p>
            <div className="mt-2 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-ink">LeetCode</h3>
                <p className="mt-1 text-xs text-ink-muted">No unofficial scraped statistics are displayed.</p>
              </div>
              <a href={codingProfilesConfig.leetcodeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                Open profile <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ) : null}

      </div>
    </section>
  );
}
