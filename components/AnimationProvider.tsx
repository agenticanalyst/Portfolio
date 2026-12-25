"use client";

import { useEffect, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

export function AnimationProvider({ children }: { children: ReactNode }) {
  const [showPreloader, setShowPreloader] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("ss-preloader-seen")) return;
    sessionStorage.setItem("ss-preloader-seen", "true");
    const showTimer = window.setTimeout(() => setShowPreloader(true), 0);
    const hideTimer = window.setTimeout(() => setShowPreloader(false), 700);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced) return;

    let smoother: ScrollSmoother | undefined;
    if (!coarse) {
      smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1,
        effects: false,
        normalizeScroll: true,
      });
    }

    const revealElements = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    const revealTriggers = revealElements.map((element) =>
      gsap.fromTo(
        element,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 86%", once: true },
        }
      )
    );

    const titleElements = gsap.utils.toArray<HTMLElement>("[data-char-reveal]");
    const splits = titleElements.map((element) => new SplitText(element, { type: "chars" }));
    splits.forEach((split) => {
      gsap.from(split.chars, {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.025,
        ease: "power3.out",
      });
    });

    return () => {
      revealTriggers.forEach((trigger) => trigger.scrollTrigger?.kill());
      splits.forEach((split) => split.revert());
      smoother?.kill();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) return;

    const cursor = document.createElement("div");
    cursor.className = "site-cursor";
    document.body.appendChild(cursor);

    const move = (event: MouseEvent) => {
      gsap.to(cursor, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.18,
        overwrite: true,
      });
    };
    const grow = () => cursor.classList.add("is-active");
    const shrink = () => cursor.classList.remove("is-active");

    window.addEventListener("mousemove", move);
    const interactive = document.querySelectorAll("a, button, article");
    interactive.forEach((element) => {
      element.addEventListener("mouseenter", grow);
      element.addEventListener("mouseleave", shrink);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      interactive.forEach((element) => {
        element.removeEventListener("mouseenter", grow);
        element.removeEventListener("mouseleave", shrink);
      });
      cursor.remove();
    };
  }, []);

  return (
    <>
      {showPreloader ? (
        <div className="site-preloader" role="status" aria-label="Loading portfolio">
          <span>Loading</span>
          <span className="site-preloader-dots" aria-hidden="true">•••</span>
        </div>
      ) : null}
      {children}
    </>
  );
}
