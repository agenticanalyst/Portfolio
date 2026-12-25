"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profileData } from "@/content/profile";
import {
  ArrowRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from "./Icons";

interface HeroProps {
  resumeAvailable: boolean;
  hasPhoto: boolean;
}

export function Hero({ resumeAvailable, hasPhoto }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.registerPlugin(ScrollTrigger);
      gsap.timeline({ delay: 0.2 })
        .from(".hero-animate-name", { opacity: 0, y: 14, duration: 0.42 })
        .from(".hero-animate-role", { opacity: 0, y: 12, duration: 0.38 }, "-=0.18")
        .from(".hero-animate-intro", { opacity: 0, y: 12, duration: 0.38 }, "-=0.16")
        .from(".hero-animate-buttons > *", { opacity: 0, y: 10, duration: 0.32, stagger: 0.08 }, "-=0.12");

      const freshCartMetric = document.querySelector("[data-freshcart-metric]");
      const quickBiteMetric = document.querySelector("[data-quickbite-metric]");
      const cart = { value: 2657 };
      const orders = { value: 0 };

      gsap.timeline({
        scrollTrigger: {
          trigger: "[data-hero-metrics]",
          start: "top 82%",
          once: true,
        },
      })
        .to(cart, {
          value: 2577,
          duration: 1.1,
          ease: "power2.out",
          onUpdate: () => {
            if (freshCartMetric) {
              freshCartMetric.textContent = `${Math.round(cart.value).toLocaleString("en-US")} → 2,577`;
            }
          },
        })
        .to(orders, {
          value: 14673,
          duration: 1.25,
          ease: "power2.out",
          onUpdate: () => {
            if (quickBiteMetric) {
              quickBiteMetric.textContent = Math.round(orders.value).toLocaleString("en-US");
            }
          },
        }, "<");
    },
    { scope: rootRef }
  );

  return (
    <section
      id="home"
      ref={rootRef}
      className="bg-surface px-6 py-16 text-center sm:px-10 sm:py-22 lg:px-14 lg:py-24"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        {hasPhoto ? (
          <div className="reveal-fade relative mb-6 h-28 w-28 overflow-hidden rounded-full border-4 border-surface shadow-[0_8px_30px_rgba(31,30,34,0.10)] ring-1 ring-line sm:h-36 sm:w-36">
            <Image
              src="/images/saurabh-profile.jpg"
              alt={`${profileData.name} portrait`}
              fill
              priority
              sizes="(max-width: 640px) 112px, 144px"
              className="object-cover"
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="reveal-fade mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-line bg-surface-subtle font-serif text-xl font-semibold text-accent"
          >
            {profileData.initials}
          </div>
        )}

        <p className="reveal-fade inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-subtle px-3.5 py-1 text-xs font-medium text-ink-muted">
          <MapPinIcon className="h-3.5 w-3.5 text-accent" />
          <span>{profileData.location}</span>
        </p>

        <h1 className="hero-animate-name reveal-fade mt-5 font-serif text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.1] font-semibold tracking-tight text-ink">
          {profileData.name}
        </h1>

        <p className="hero-animate-role reveal-fade-delay mt-3 font-mono text-xs font-medium tracking-[0.18em] text-accent sm:text-sm">
          {profileData.headline}
        </p>

        <p className="hero-animate-intro reveal-fade-delay mt-6 max-w-[65ch] text-base leading-relaxed text-ink-muted sm:text-[17px]">
          {profileData.introduction}
        </p>

        <div data-hero-metrics className="reveal-fade-delay mt-7 grid w-full max-w-2xl grid-cols-2 overflow-hidden rounded-xl border border-line bg-surface-subtle sm:grid-cols-4" aria-label="Key project results">
          {[
            ["2,657 → 2,577", "FreshCart records"],
            ["14,673", "QuickBite orders"],
            ["Rs 809,220.15", "Verified revenue"],
            ["Synthetic", "BankRisk AI data"],
          ].map(([value, label]) => (
            <div key={label} className="border-b border-r border-line px-3 py-3 text-center last:border-r-0 sm:border-b-0">
              <p
                className="font-serif text-sm font-semibold text-ink sm:text-base"
                {...(label === "FreshCart records" ? { "data-freshcart-metric": "" } : {})}
                {...(label === "QuickBite orders" ? { "data-quickbite-metric": "" } : {})}
              >
                {value}
              </p>
              <p className="mt-0.5 text-[10px] leading-tight text-ink-muted sm:text-xs">{label}</p>
            </div>
          ))}
        </div>

        <div className="hero-animate-buttons reveal-fade-delay mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            <span>View Projects</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>

          {resumeAvailable ? (
            <a
              href={profileData.resume.path}
              download="Saurabh_Sen_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent"
            >
              <DownloadIcon className="h-4 w-4 text-accent" />
              <span>Download Resume</span>
            </a>
          ) : null}
        </div>

        <div className="reveal-fade-delay mt-8 flex items-center justify-center gap-3 border-t border-line pt-6">
          <a
            href={profileData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface-subtle text-ink-muted transition-colors hover:border-accent hover:text-accent"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={profileData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface-subtle text-ink-muted transition-colors hover:border-accent hover:text-accent"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profileData.email}`}
            aria-label="Email Saurabh Sen"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface-subtle text-ink-muted transition-colors hover:border-accent hover:text-accent"
          >
            <MailIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
