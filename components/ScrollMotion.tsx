"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

export function ScrollMotion() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.registerPlugin(ScrollTrigger);

      gsap.utils.toArray<HTMLElement>("section h2").forEach((heading) => {
        gsap.from(heading, {
          opacity: 0,
          y: 18,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 88%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("section").forEach((section) => {
        const cards = Array.from(section.querySelectorAll<HTMLElement>("article"));
        if (cards.length === 0) return;

        gsap.from(cards, {
          opacity: 0,
          y: 22,
          duration: 0.46,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        });
      });
    },
    {}
  );

  return <div ref={rootRef} aria-hidden="true" className="hidden" />;
}
