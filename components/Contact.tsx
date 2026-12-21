"use client";

import { useEffect, useRef, useState } from "react";
import { personalInfo } from "@/data/personal";
import {
  AlertCircleIcon,
  CheckCircleIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "./Icons";
import { SectionHeader } from "./SectionHeader";

const INQUIRY_CATEGORIES = [
  "Job Opportunity",
  "Internship",
  "Freelance",
  "Collaboration",
  "Technical Discussion",
  "Other",
] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d][\d\s\-().]{6,19}$/;

export function Contact() {
  const mountTimeRef = useRef<number>(0);

  useEffect(() => {
    mountTimeRef.current = Date.now();
  }, []);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState<string>("Job Opportunity");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setStatus({ type: "error", text: "Please enter your full name." });
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (trimmedPhone.length > 0 && !PHONE_REGEX.test(trimmedPhone)) {
      setStatus({
        type: "error",
        text: "Please enter a valid phone number or leave it blank.",
      });
      return;
    }
    if (trimmedSubject.length < 3) {
      setStatus({ type: "error", text: "Please provide a brief subject." });
      return;
    }
    if (trimmedMessage.length < 10) {
      setStatus({
        type: "error",
        text: "Please enter a message of at least 10 characters.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          category,
          subject: trimmedSubject,
          message: trimmedMessage,
          website,
          elapsedMs: Date.now() - mountTimeRef.current,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setStatus({
          type: "error",
          text:
            payload.error ||
            "Unable to submit your inquiry right now. Please try again.",
        });
      } else {
        setStatus({
          type: "success",
          text:
            payload.message ||
            "Your inquiry has been sent successfully. Thank you for reaching out.",
        });
        setName("");
        setEmail("");
        setPhone("");
        setSubject("");
        setMessage("");
        mountTimeRef.current = Date.now();
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error while submitting form. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="border-t border-border bg-surface px-6 py-16 sm:px-10 sm:py-20 lg:px-14"
    >
      <SectionHeader
        index="11 / Contact & Business Inquiry"
        title="Get in Touch"
        description="Open to internships, full-stack software engineering roles, data science collaborations, and technical discussions."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Direct Contact Details */}
        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-border bg-surface-muted p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              Direct Channels
            </p>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Reach out directly via email, phone, or professional profiles, or
              submit the structured inquiry form.
            </p>

            <dl className="mt-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <dt className="font-mono text-[11px] uppercase text-secondary">
                    Email {personalInfo.isEmailPlaceholder ? "(Editable Placeholder)" : ""}
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="font-medium text-foreground transition-colors hover:text-accent"
                    >
                      {personalInfo.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <dt className="font-mono text-[11px] uppercase text-secondary">
                    Phone {personalInfo.isPhonePlaceholder ? "(Editable Placeholder)" : ""}
                  </dt>
                  <dd>
                    <a
                      href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                      className="font-medium text-foreground transition-colors hover:text-accent"
                    >
                      {personalInfo.phone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <dt className="font-mono text-[11px] uppercase text-secondary">
                    Location
                  </dt>
                  <dd className="font-medium text-foreground">
                    {personalInfo.location}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <GitHubIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <dt className="font-mono text-[11px] uppercase text-secondary">
                    GitHub
                  </dt>
                  <dd>
                    <a
                      href={personalInfo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-foreground transition-colors hover:text-accent"
                    >
                      github.com/{personalInfo.githubUsername}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <LinkedInIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <dt className="font-mono text-[11px] uppercase text-secondary">
                    LinkedIn {personalInfo.isLinkedinPlaceholder ? "(Editable Placeholder)" : ""}
                  </dt>
                  <dd>
                    <a
                      href={personalInfo.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-foreground transition-colors hover:text-accent"
                    >
                      LinkedIn Profile
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </aside>

        {/* Inquiry Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-border bg-surface-muted p-6 sm:p-8"
          >
            {/* Honeypot field hidden from human users */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-foreground"
                >
                  Full Name <span className="text-accent">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2 text-sm text-foreground placeholder:text-secondary/60 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-foreground"
                >
                  Email Address <span className="text-accent">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2 text-sm text-foreground placeholder:text-secondary/60 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-semibold text-foreground"
                >
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2 text-sm text-foreground placeholder:text-secondary/60 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-category"
                  className="block text-xs font-semibold text-foreground"
                >
                  Inquiry Category <span className="text-accent">*</span>
                </label>
                <select
                  id="contact-category"
                  name="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
                >
                  {INQUIRY_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-semibold text-foreground"
              >
                Subject <span className="text-accent">*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief summary of the opportunity or topic"
                className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2 text-sm text-foreground placeholder:text-secondary/60 focus:border-accent focus:outline-none"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-foreground"
              >
                Message <span className="text-accent">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share role details, project scope, timeline, or technical context..."
                className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2 text-sm text-foreground placeholder:text-secondary/60 focus:border-accent focus:outline-none"
              />
            </div>

            {status ? (
              <div
                role="status"
                className={`mt-5 flex items-start gap-2.5 rounded-lg border p-3.5 text-xs leading-relaxed ${
                  status.type === "success"
                    ? "border-accent/40 bg-accent-soft text-foreground"
                    : "border-red-300 bg-red-50 text-red-900"
                }`}
              >
                {status.type === "success" ? (
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                ) : (
                  <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                )}
                <span>{status.text}</span>
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[11px] text-secondary">
                Protected with server-side validation and spam filtering.
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Sending Inquiry..." : "Send Inquiry"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
