"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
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
      const split = new SplitText(".hero-name", { type: "chars" });
      const timeline = gsap.timeline({ delay: 0.82 });
      timeline
        .from(split.chars, { opacity: 0, y: 28, duration: 0.55, stagger: 0.018, ease: "power3.out" })
        .from(".hero-role", { opacity: 0, y: 16, duration: 0.42 }, "-=0.28")
        .from(".hero-intro", { opacity: 0, y: 18, duration: 0.42 }, "-=0.22")
        .from(".hero-action", { opacity: 0, y: 12, duration: 0.35, stagger: 0.06 }, "-=0.2")
        .from(".data-point", { opacity: 0, scale: 0.7, transformOrigin: "center", duration: 0.5, stagger: 0.025 }, "-=0.5");

      const format = (value: number) => value.toLocaleString("en-US");
      const cartState = { value: 2657 };
      const orderState = { value: 0 };
      const cartMetric = document.querySelector("[data-cart-metric]");
      const orderMetric = document.querySelector("[data-order-metric]");

      gsap.timeline({
        scrollTrigger: {
          trigger: ".hero-metrics",
          start: "top 82%",
          once: true,
        },
      })
        .to(cartState, {
          value: 2577,
          duration: 1.15,
          ease: "power2.out",
          onUpdate: () => {
            if (cartMetric) cartMetric.textContent = `${format(Math.round(cartState.value))} → 2,577`;
          },
        })
        .to(orderState, {
          value: 14673,
          duration: 1.25,
          ease: "power2.out",
          onUpdate: () => {
            if (orderMetric) orderMetric.textContent = format(Math.round(orderState.value));
          },
        }, "<");

      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
      const magneticCleanups: Array<() => void> = [];
      if (finePointer.matches) {
        gsap.utils.toArray<HTMLElement>(".magnetic").forEach((button) => {
          const move = (event: MouseEvent) => {
            const rect = button.getBoundingClientRect();
            const x = event.clientX - (rect.left + rect.width / 2);
            const y = event.clientY - (rect.top + rect.height / 2);
            gsap.to(button, { x: x * 0.12, y: y * 0.12, duration: 0.28, ease: "power2.out", overwrite: true });
          };
          const leave = () => {
            gsap.to(button, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.55)", overwrite: true });
          };
          button.addEventListener("mousemove", move);
          button.addEventListener("mouseleave", leave);
          magneticCleanups.push(() => {
            button.removeEventListener("mousemove", move);
            button.removeEventListener("mouseleave", leave);
          });
        });
      }

      return () => {
        split.revert();
        magneticCleanups.forEach((cleanup) => cleanup());
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.trigger && rootRef.current?.contains(trigger.trigger as Element)) trigger.kill();
        });
      };
    },
    { scope: rootRef }
  );

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative isolate overflow-hidden bg-[#0A0D14] px-6 py-20 sm:px-10 sm:py-24 lg:min-h-[720px] lg:px-14 lg:py-28"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 560 420"
        className="pointer-events-none absolute right-[-180px] top-6 h-[520px] w-[680px] opacity-35 lg:right-[-40px] lg:top-1/2 lg:h-[610px] lg:w-[760px] lg:-translate-y-1/2"
      >
        <polyline
          fill="none"
          stroke="#5B8CFF"
          strokeWidth="1.5"
          strokeOpacity="0.7"
          points="20,330 85,286 130,304 188,212 246,238 310,142 370,172 430,96 510,116"
        />
        {[
          [20, 330],
          [85, 286],
          [130, 304],
          [188, 212],
          [246, 238],
          [310, 142],
          [370, 172],
          [430, 96],
          [510, 116],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} className="data-point" cx={cx} cy={cy} r="5" fill="#EEF1F7" stroke="#5B8CFF" strokeWidth="3" />
        ))}
      </svg>

      <div className="relative z-10 mx-auto flex max-w-[1120px] flex-col items-start">
        {hasPhoto ? (
          <div className="relative mb-7 h-24 w-24 overflow-hidden rounded-full border border-[#222B3D] sm:h-28 sm:w-28">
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
            className="mb-7 flex h-12 w-12 items-center justify-center rounded-full border border-[#222B3D] bg-[#121826] font-[family-name:var(--font-display)] text-sm font-semibold text-[#5B8CFF]"
          >
            {profileData.initials}
          </div>
        )}

        <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#9AA4B8]">
          <MapPinIcon className="h-3.5 w-3.5 text-[#5B8CFF]" />
          <span>{profileData.location}</span>
        </p>

        <h1 className="hero-name mt-6 max-w-[820px] font-[family-name:var(--font-display)] text-[clamp(3.25rem,9vw,7.5rem)] font-semibold leading-[0.86] tracking-[-0.065em] text-[#EEF1F7]">
          {profileData.name.split(" ").map((word) => (
            <span key={word} className="block">
              {word}
            </span>
          ))}
        </h1>

        <p className="hero-role mt-6 max-w-2xl font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#5B8CFF] sm:text-sm">
          {profileData.headline}
        </p>

        <p className="hero-intro mt-5 max-w-[62ch] text-base leading-relaxed text-[#9AA4B8] sm:text-lg">
          {profileData.introduction}
        </p>

        <div className="hero-metrics mt-8 grid w-full max-w-[720px] grid-cols-2 border-y border-[#222B3D] sm:grid-cols-4" aria-label="Key project results">
          {[
            ["2,657 → 2,577", "FreshCart records"],
            ["14,673", "QuickBite orders"],
            ["Rs 809,220.15", "Verified revenue"],
            ["Synthetic", "BankRisk AI data"],
          ].map(([value, label]) => (
            <div key={label} className="hero-action border-r border-[#222B3D] px-4 py-4 last:border-r-0 [&:nth-child(2)]:border-r-0 sm:[&:nth-child(2)]:border-r sm:px-5">
              <p
                className="font-[family-name:var(--font-display)] text-base font-semibold text-[#EEF1F7] sm:text-lg"
                {...(label === "FreshCart records" ? { "data-cart-metric": "" } : {})}
                {...(label === "QuickBite orders" ? { "data-order-metric": "" } : {})}
              >
                {value}
              </p>
              <p className="mt-1 text-[10px] leading-tight text-[#9AA4B8] sm:text-xs">{label}</p>
            </div>
          ))}
        </div>

        <div className="hero-action mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/#projects"
            className="magnetic inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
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
