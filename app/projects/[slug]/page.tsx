import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProjectDetails } from "@/components/ProjectDetails";
import { profileData } from "@/content/profile";
import { getAllProjectSlugs, getProjectBySlug } from "@/content/projects";

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${slug}`,
    },
    openGraph: {
      title: `${project.title} | ${profileData.name}`,
      description: project.shortDescription,
      type: "article",
      url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://saurabh-sen-portfolio.vercel.app"}/projects/${slug}`,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${project.title} project case study`,
        },
      ],
    },
  };
}

export default async function ProjectCaseStudyPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const resumeAvailable = fs.existsSync(
    path.join(process.cwd(), "public", "resume", "Saurabh_Sen_Resume.pdf")
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.shortDescription,
    programmingLanguage: project.techStack,
    author: {
      "@type": "Person",
      name: profileData.name,
    },
    ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar resumeAvailable={resumeAvailable} />
      <main id="main-content" className="flex-1">
        <ProjectDetails project={project} />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </div>
  );
}
