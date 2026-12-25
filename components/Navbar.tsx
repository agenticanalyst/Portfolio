"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { profileData } from "@/content/profile";
import { CloseIcon, DownloadIcon, MenuIcon } from "./Icons";

const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Education", href: "/#education" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Contact", href: "/#contact" },
];

interface NavbarProps {
  resumeAvailable: boolean;
}

export function Navbar({ resumeAvailable }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!mobileOpen) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.timeline()
        .to(overlayRef.current, { opacity: 1, duration: 0.28, ease: "power2.out" })
        .from(".overlay-menu-link", { opacity: 0, y: 18, duration: 0.38, stagger: 0.055 }, 0.08);
    },
    { dependencies: [mobileOpen], scope: overlayRef }
  );

  useEffect(() => {
    if (!mobileOpen) return;

    const drawer = drawerRef.current;
    const focusables = drawer?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])'
    );
    const first = focusables?.[0];
    const last = focusables?.[focusables.length - 1];
    first?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }
      if (event.key === "Tab" && focusables && focusables.length > 0) {
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-[100] border-b border-line bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/#home"
          className="flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-ink transition-colors hover:text-accent"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-line bg-surface font-serif text-xs font-semibold text-accent">
            {profileData.initials}
          </span>
          <span>{profileData.name}</span>
        </Link>

        <button
          ref={toggleBtnRef}
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent/50"
        >
          {mobileOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-navigation"
          ref={(node) => {
            drawerRef.current = node;
            overlayRef.current = node;
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 flex flex-col bg-[#0A0D14] px-6 pb-8 pt-24 opacity-0 sm:px-10"
        >
          <nav className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col justify-center" aria-label="Primary navigation">
            {navLinks.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="overlay-menu-link group flex items-baseline gap-4 border-b border-[#222B3D] py-3 font-[family-name:var(--font-display)] text-[clamp(2.25rem,7vw,5.25rem)] font-semibold leading-none tracking-[-0.055em] text-[#EEF1F7] transition-colors hover:text-[#5B8CFF]"
              >
                <span className="text-xs font-medium tracking-normal text-[#9AA4B8]">{String(index + 1).padStart(2, "0")}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {resumeAvailable ? (
            <div className="mt-4 border-t border-line pt-4">
              <a
                href={profileData.resume.path}
                download="Saurabh_Sen_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-accent px-3 py-2 text-xs font-medium text-white"
              >
                <DownloadIcon className="h-3.5 w-3.5" />
                <span>Download Resume</span>
              </a>
            </div>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
