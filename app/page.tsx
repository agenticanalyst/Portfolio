import fs from "node:fs";
import path from "node:path";
import { About } from "@/components/About";
import { Achievements } from "@/components/Achievements";
import { CodingProfiles } from "@/components/CodingProfiles";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Expertise } from "@/components/Expertise";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Resume } from "@/components/Resume";
import { Certifications } from "@/components/Certifications";
import { profileData } from "@/content/profile";
import { Preloader } from "@/components/Preloader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CoreToolsMarquee } from "@/components/CoreToolsMarquee";
import { ScrollMotion } from "@/components/ScrollMotion";

export default function Home() {
  const resumeAvailable = fs.existsSync(
    path.join(process.cwd(), "public", "resume", "Saurabh_Sen_Resume.pdf")
  );

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://saurabh-sen-portfolio.vercel.app";
  const primaryEdu = profileData.education[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profileData.name,
    url: siteUrl,
    jobTitle: profileData.headline,
    description: profileData.introduction,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jabalpur",
      addressRegion: "Madhya Pradesh",
      addressCountry: "IN",
    },
    alumniOf: primaryEdu
      ? {
          "@type": "EducationalOrganization",
          name: primaryEdu.institution,
        }
      : undefined,
    sameAs: [
      profileData.githubUrl,
      profileData.linkedinUrl,
    ],
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Preloader />
      <SmoothScroll />
      <ScrollMotion />
      <Navbar resumeAvailable={resumeAvailable} />

      <main
        id="main-content"
        className="flex-1 px-3 py-4 sm:px-6 sm:py-8 lg:px-8 lg:py-10"
      >
        <div className="mx-auto w-full max-w-[1160px] overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_1px_4px_rgba(31,30,28,0.03)] sm:rounded-3xl">
          <Hero resumeAvailable={resumeAvailable} hasPhoto={false} />
          <CoreToolsMarquee />
          <About />
          <Education />
          <Expertise />
          <Projects />
          <Experience />
          <Certifications />
          <Achievements />
          <CodingProfiles />
          <Resume resumeAvailable={resumeAvailable} />
          <Contact />
        </div>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
