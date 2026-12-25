"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { profileData } from "@/content/profile";

export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useGSAP(
    () => {
      if (typeof window === "undefined") return;
      if (window.sessionStorage.getItem("portfolio-preloader-seen")) {
        setVisible(false);
        return;
      }

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.sessionStorage.setItem("portfolio-preloader-seen", "1");

      if (reduceMotion) {
        setVisible(false);
        return;
      }

      const timeline = gsap.timeline({
        delay: 0.12,
        onComplete: () => setVisible(false),
      });
      timeline
        .from(".preloader-mark", { opacity: 0, scale: 0.92, duration: 0.32 })
        .to(".preloader-mark", { opacity: 0, scale: 1.06, duration: 0.22 }, 0.62)
        .to(rootRef.current, { opacity: 0, duration: 0.28, ease: "power2.inOut" }, 0.68);
    },
    { scope: rootRef }
  );

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0A0D14]"
      role="status"
      aria-label="Loading portfolio"
    >
      <span className="preloader-mark font-[family-name:var(--font-display)] text-5xl font-semibold tracking-[-0.06em] text-[#EEF1F7]">
        {profileData.initials}
      </span>
    </div>
  );
}
