import { codingProfilesConfig } from "@/content/coding-profiles";
import { featuredProjects } from "@/content/projects";

export interface FeaturedGitHubRepo {
  name: string;
  description: string;
  language: string | null;
  updatedAt: string;
  htmlUrl: string;
  caseStudySlug?: string;
}

export interface GitHubCodingData {
  source: "live" | "fallback";
  username: string;
  profileUrl: string;
  repositories: FeaturedGitHubRepo[];
}

function buildStaticFallback(): FeaturedGitHubRepo[] {
  return featuredProjects
    .filter((p) => Boolean(p.repoName && p.repoUrl))
    .map((p) => ({
      name: p.repoName as string,
      description: p.shortDescription,
      language: p.techStack[0] ?? null,
      updatedAt: "2026-12",
      htmlUrl: p.repoUrl as string,
      caseStudySlug: p.slug,
    }));
}

export async function getFeaturedGitHubRepos(): Promise<GitHubCodingData> {
  const { username, profileUrl } = codingProfilesConfig.github;
  const fallback = buildStaticFallback();
  const featuredNames = new Set(
    featuredProjects.map((p) => p.repoName).filter(Boolean)
  );
  const slugByRepoName = new Map(
    featuredProjects
      .filter((p) => p.repoName)
      .map((p) => [p.repoName as string, p.slug])
  );

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "saurabh-sen-portfolio",
  };

  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
      {
        headers,
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 21600 },
      }
    );

    if (!res.ok) {
      throw new Error(`GitHub HTTP ${res.status}`);
    }

    const reposRaw = (await res.json()) as Array<{
      name: string;
      description: string | null;
      language: string | null;
      updated_at: string;
      html_url: string;
    }>;

    const matched = reposRaw
      .filter((repo) => featuredNames.has(repo.name))
      .map((repo) => ({
        name: repo.name,
        description:
          repo.description ||
          "Verified portfolio repository on GitHub.",
        language: repo.language,
        updatedAt: repo.updated_at.slice(0, 10),
        htmlUrl: repo.html_url,
        caseStudySlug: slugByRepoName.get(repo.name),
      }));

    if (matched.length === 0) {
      return {
        source: "fallback",
        username,
        profileUrl,
        repositories: fallback,
      };
    }

    return {
      source: "live",
      username,
      profileUrl,
      repositories: matched,
    };
  } catch {
    return {
      source: "fallback",
      username,
      profileUrl,
      repositories: fallback,
    };
  }
}
