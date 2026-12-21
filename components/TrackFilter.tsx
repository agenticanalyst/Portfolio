"use client";

import type { CareerTrackId } from "@/content/schema";

export type TrackFilterValue = "all" | CareerTrackId;

interface TrackFilterProps {
  selected: TrackFilterValue;
  onChange: (value: TrackFilterValue) => void;
  counts?: {
    all: number;
    "data-science": number;
    "software-engineering": number;
  };
}

const options: { value: TrackFilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "data-science", label: "Data Science" },
  { value: "software-engineering", label: "Software Engineering" },
];

export function TrackFilter({ selected, onChange, counts }: TrackFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter projects by track"
      className="flex flex-wrap items-center gap-2"
    >
      {options.map((opt) => {
        const active = selected === opt.value;
        const count = counts?.[opt.value];
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              active
                ? "border-accent bg-accent text-white"
                : "border-line bg-surface text-ink-muted hover:border-accent/50 hover:text-ink"
            }`}
          >
            {opt.label}
            {typeof count === "number" ? ` (${count})` : ""}
          </button>
        );
      })}
    </div>
  );
}
