"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useGSAP(
    () => {
      if (typeof window === "undefined") return;
      if (window.sessionStorage.getItem("ss-preloader-seen")) {
        setVisible(false);
        return;
      }

      window.sessionStorage.setItem("ss-preloader-seen", "1");
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setVisible(false);
        return;
      }

      gsap.timeline({
        onComplete: () => setVisible(false),
      })
        .from(".preloader-mark", { opacity: 0, scale: 0.92, duration: 0.28 })
        .to(".preloader-mark", { opacity: 0, scale: 1.04, duration: 0.22 }, 0.64)
        .to(rootRef.current, { opacity: 0, duration: 0.14 }, 0.86);
    },
    { scope: rootRef }
  );

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#F5F3EE]"
      role="status"
      aria-label="Loading portfolio"
    >
      <span className="preloader-mark font-serif text-5xl font-semibold text-[#7B2D3B]">
        SS
      </span>
    </div>
  );
}
