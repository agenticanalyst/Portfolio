"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { profileData } from "@/content/profile";
import { ArrowUpIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

const footerNav = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Education", href: "/#education" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Resume", href: "/#resume" },
  { label: "Contact", href: "/#contact" },
  { label: "GitHub", href: profileData.githubUrl },
];

const emptySubscribe = () => () => {};

export function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="border-t border-white/10 bg-ink py-12 text-white">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-white/15 pb-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-base font-semibold text-white">
              {profileData.name}
            </p>
            <p className="mt-1 text-sm font-medium text-white/70">
              B.Tech in Artificial Intelligence and Data Science
            </p>
            <p className="mt-1 text-xs text-white/60">
              {profileData.headline}
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-white/60">
              {profileData.location}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
              Navigation
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2"
            >
              {footerNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-xs text-white/60 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 md:col-span-3 md:items-end">
            <div className="flex items-center gap-2.5">
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:border-white/50 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:border-white/50 hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profileData.email}`}
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:border-white/50 hover:text-white"
              >
                <MailIcon className="h-4 w-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/50"
            >
              <ArrowUpIcon className="h-3.5 w-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {profileData.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            Built with Next.js &amp; TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
}
