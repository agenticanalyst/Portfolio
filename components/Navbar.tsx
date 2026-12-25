"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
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
  { label: "Coding Profiles", href: "/#coding-profiles" },
  { label: "Contact", href: "/#contact" },
];

interface NavbarProps {
  resumeAvailable: boolean;
}

export function Navbar({ resumeAvailable }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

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
    gsap.fromTo(
      "#mobile-navigation a",
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, stagger: 0.04, ease: "power3.out" }
    );
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur-sm">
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

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          <Link href="/#about" className="text-[13px] font-medium text-ink-muted transition-colors hover:text-ink">About</Link>
          <Link href="/#expertise" className="text-[13px] font-medium text-ink-muted transition-colors hover:text-ink">Expertise</Link>
          <Link href="/#projects" className="text-[13px] font-medium text-ink-muted transition-colors hover:text-ink">Projects</Link>
          <Link href="/#experience" className="text-[13px] font-medium text-ink-muted transition-colors hover:text-ink">Experience</Link>
          <Link href="/#contact" className="text-[13px] font-medium text-ink-muted transition-colors hover:text-ink">Contact</Link>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {resumeAvailable ? (
            <a
              href={profileData.resume.path}
              download="Saurabh_Sen_Resume.pdf"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink px-4 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <DownloadIcon className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          ) : null}
        </div>

        <button
          ref={toggleBtnRef}
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent/50 lg:hidden"
        >
          {mobileOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-navigation"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto border-t border-line bg-bg px-5 py-8 lg:hidden"
        >
          <nav className="mx-auto grid max-w-[1120px] gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-line py-3 font-serif text-2xl font-semibold text-ink transition-colors hover:text-accent"
              >
                {item.label}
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
