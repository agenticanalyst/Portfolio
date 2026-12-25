"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function CoreToolsMarquee() {
  const rootRef = useRef<HTMLDivElement>(null);
  const tools = ["Python", "SQL", "Pandas", "Power BI", "FastAPI"];
  const repeated = [...tools, ...tools];

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.to(".core-tools-track", {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1,
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="overflow-hidden border-y border-line bg-surface-subtle" aria-label="Core tools">
      <div className="core-tools-track flex w-max items-center py-4">
        {repeated.map((tool, index) => (
          <span
            key={`${tool}-${index}`}
            className="flex items-center whitespace-nowrap px-7 font-serif text-lg font-semibold text-ink sm:px-10"
          >
            {tool}
            <span aria-hidden="true" className="ml-7 h-1.5 w-1.5 rounded-full bg-accent sm:ml-10" />
          </span>
        ))}
      </div>
    </div>
  );
}
