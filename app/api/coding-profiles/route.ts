import { codingProfilesConfig } from "@/content/coding-profiles";
import { getFeaturedGitHubRepos } from "@/lib/github";

export async function GET() {
  const github = await getFeaturedGitHubRepos();

  return Response.json(
    {
      github,
      leetcodeUrl: codingProfilesConfig.leetcodeUrl,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=43200",
      },
    }
  );
}
