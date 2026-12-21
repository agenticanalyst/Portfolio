"use client";

import { useMemo, useState } from "react";
import {
  proficiencyDescriptions,
  skillCategories,
  type ProficiencyLevel,
} from "@/data/skills";
import { SectionHeader } from "./SectionHeader";

const proficiencyOrder: ProficiencyLevel[] = [
  "Proficient",
  "Intermediate",
  "Currently Learning",
];

const levelBadgeStyles: Record<ProficiencyLevel, string> = {
  Proficient: "border-accent/40 bg-accent-soft text-accent",
  Intermediate: "border-border bg-surface text-foreground",
  "Currently Learning": "border-dashed border-border bg-surface-muted text-secondary",
};

const levelDotStyles: Record<ProficiencyLevel, string> = {
  Proficient: "bg-accent",
  Intermediate: "bg-foreground/55",
  "Currently Learning": "bg-secondary/40",
};

type TrackFilter =
  | "All Tracks"
  | "AI & Data Science"
  | "Software Engineering"
  | "Core & Tooling";

export function Skills() {
  const [selectedLevel, setSelectedLevel] = useState<"All" | ProficiencyLevel>("All");
  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>("All Tracks");

  const levelCounts = useMemo(() => {
    const counts: Record<ProficiencyLevel, number> = {
      Proficient: 0,
      Intermediate: 0,
      "Currently Learning": 0,
    };
    for (const category of skillCategories) {
      for (const skill of category.skills) {
        counts[skill.level] += 1;
      }
    }
    return counts;
  }, []);

  const filteredCategories = useMemo(() => {
    return skillCategories
      .filter((cat) => selectedTrack === "All Tracks" || cat.track === selectedTrack)
      .map((cat) => ({
        ...cat,
        skills:
          selectedLevel === "All"
            ? cat.skills
            : cat.skills.filter((skill) => skill.level === selectedLevel),
      }))
      .filter((cat) => cat.skills.length > 0);
  }, [selectedLevel, selectedTrack]);

  return (
    <section
      id="skills"
      className="border-t border-border bg-surface-muted px-6 py-16 sm:px-10 sm:py-20 lg:px-14"
    >
      <SectionHeader
        index="06 / Technical Skills"
        title="Technical Stack & Proficiency"
        description="Categorized across 12 technical domains with honest proficiency tiers—distinguishing daily tools from active learning tracks."
      />

      {/* Proficiency Legend */}
      <div className="mb-6 grid gap-3 rounded-xl border border-border bg-surface p-4 sm:grid-cols-3">
        {proficiencyOrder.map((level) => (
          <div key={level} className="flex items-start gap-2.5">
            <span
              className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${levelDotStyles[level]}`}
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-foreground">
                  {level}
                </span>
                <span className="font-mono text-[11px] text-secondary">
                  ({levelCounts[level]})
                </span>
              </div>
              <p className="mt-0.5 text-xs text-secondary">
                {proficiencyDescriptions[level]}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Controls */}
      <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter by track"
        >
          {(
            [
              "All Tracks",
              "AI & Data Science",
              "Software Engineering",
              "Core & Tooling",
            ] as TrackFilter[]
          ).map((track) => {
            const active = selectedTrack === track;
            return (
              <button
                key={track}
                type="button"
                onClick={() => setSelectedTrack(track)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-accent bg-accent text-white"
                    : "border-border bg-surface text-secondary hover:border-foreground/30 hover:text-foreground"
                }`}
              >
                {track}
              </button>
            );
          })}
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter by proficiency level"
        >
          {(["All", ...proficiencyOrder] as const).map((level) => {
            const active = selectedLevel === level;
            return (
              <button
                key={level}
                type="button"
                onClick={() => setSelectedLevel(level)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-foreground bg-foreground text-white"
                    : "border-border bg-surface text-secondary hover:border-foreground/30 hover:text-foreground"
                }`}
              >
                {level === "All" ? "All Levels" : level}
              </button>
            );
          })}
        </div>
      </div>

      {/* Categorized Skill Cards */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredCategories.map((category) => (
          <article
            key={category.id}
            className="flex flex-col rounded-xl border border-border bg-surface p-5"
          >
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-border bg-surface-muted font-mono text-[11px] font-semibold text-accent">
                  {category.code}
                </span>
                <h3 className="text-sm font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>
              <span className="font-mono text-[11px] text-secondary">
                {category.skills.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill.name}
                  title={`${skill.name} — ${skill.level}`}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium ${levelBadgeStyles[skill.level]}`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${levelDotStyles[skill.level]}`}
                  />
                  <span>{skill.name}</span>
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
