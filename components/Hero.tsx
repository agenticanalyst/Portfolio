import Image from "next/image";
import Link from "next/link";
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
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-bg px-6 py-20 sm:px-10 sm:py-24 lg:px-14 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1120px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div>
        {hasPhoto ? (
          <div className="reveal-fade relative mb-7 h-28 w-28 overflow-hidden rounded-full border-4 border-surface shadow-[0_8px_30px_rgba(31,30,34,0.10)] ring-1 ring-line sm:h-36 sm:w-36">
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
          <div aria-hidden="true" className="reveal-fade mb-7 inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface font-serif text-sm font-semibold text-accent">
            {profileData.initials}
          </div>
        )}

        <p className="reveal-fade inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
          <MapPinIcon className="h-3.5 w-3.5 text-accent" />
          <span>{profileData.location}</span>
        </p>

        <h1 data-char-reveal className="reveal-fade mt-5 max-w-[800px] font-serif text-[clamp(3.25rem,8vw,7rem)] leading-[0.88] font-semibold tracking-[-0.055em] text-ink">
          {profileData.name}
        </h1>

        <p className="reveal-fade-delay mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-accent sm:text-base">
          {profileData.headline}
        </p>

        <p className="reveal-fade-delay mt-5 max-w-[68ch] text-base leading-relaxed text-ink-muted sm:text-lg">
          {profileData.introduction}
        </p>

        <div className="reveal-fade-delay mt-7 overflow-hidden border-y border-line py-3" aria-label="Core tools">
          <div className="tool-marquee">
            {["Python", "SQL", "Pandas", "Machine Learning", "Generative AI", "Next.js",
              "Python", "SQL", "Pandas", "Machine Learning", "Generative AI", "Next.js"].map((tool, index) => (
              <span key={`${tool}-${index}`}>{tool}<i aria-hidden="true" /></span>
            ))}
          </div>
        </div>

        <div className="reveal-fade-delay mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            <span>View Projects</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>

          {resumeAvailable ? (
            <a
              href={profileData.resume.path}
              download="Saurabh_Sen_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-accent"
            >
              <DownloadIcon className="h-4 w-4 text-accent" />
              <span>Download Resume</span>
            </a>
          ) : null}
        </div>

        <div className="reveal-fade-delay mt-8 flex items-center gap-3">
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

        <aside aria-label="Analytics and AI focus" className="hidden lg:block">
          <div className="relative aspect-square rounded-full border border-line bg-surface p-8 shadow-[0_18px_60px_rgba(49,46,129,0.08)]">
            <div className="absolute inset-[18%] rounded-full border border-dashed border-accent/40" />
            <div className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-center text-xs font-semibold uppercase leading-relaxed tracking-[0.14em] text-white">
              Data<br />→<br />Decision
            </div>
            <span className="absolute left-5 top-16 h-2 w-2 rounded-full bg-accent" />
            <span className="absolute bottom-12 right-8 h-3 w-3 rounded-full border-2 border-accent" />
          </div>
        </aside>
      </div>
    </section>
  );
}
