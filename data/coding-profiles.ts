export interface LeetCodeConfig {
  username: string | null;
  profileUrl: string | null;
  /**
   * Optional manual fallback values used only if live LeetCode GraphQL fetch is unavailable.
   * Keep null unless you enter your verified statistics.
   */
  manualStats: {
    totalSolved: number | null;
    easySolved: number | null;
    mediumSolved: number | null;
    hardSolved: number | null;
    acceptanceRate: string | null;
    contestRating: number | null;
    globalRanking: number | null;
  };
}

export interface GitHubConfig {
  username: string;
  profileUrl: string;
  /**
   * Optional manual snapshot note; live counts are fetched from GitHub REST API when reachable.
   */
  contributionsNote: string;
}

export interface OtherCodingPlatform {
  id: "hackerrank" | "codechef" | "geeksforgeeks";
  name: string;
  username: string | null;
  profileUrl: string | null;
  ratingOrRank: string | null;
  problemsSolved: number | null;
  highlights: string | null;
}

export interface CodingProfilesConfig {
  github: GitHubConfig;
  leetcode: LeetCodeConfig;
  otherPlatforms: OtherCodingPlatform[];
}

export const codingProfilesConfig: CodingProfilesConfig = {
  github: {
    username: "agenticanalyst",
    profileUrl: "https://github.com/agenticanalyst",
    contributionsNote: "Live repository, follower, and language breakdown pulled from GitHub API.",
  },
  leetcode: {
    username: "Agentic",
    profileUrl: "https://leetcode.com/u/Agentic/",
    manualStats: {
      totalSolved: null,
      easySolved: null,
      mediumSolved: null,
      hardSolved: null,
      acceptanceRate: null,
      contestRating: null,
      globalRanking: null,
    },
  },
  // Only platforms with a non-null `profileUrl` will be displayed on the website.
  otherPlatforms: [
    {
      id: "hackerrank",
      name: "HackerRank",
      username: null,
      profileUrl: null,
      ratingOrRank: null,
      problemsSolved: null,
      highlights: null,
    },
    {
      id: "codechef",
      name: "CodeChef",
      username: null,
      profileUrl: null,
      ratingOrRank: null,
      problemsSolved: null,
      highlights: null,
    },
    {
      id: "geeksforgeeks",
      name: "GeeksforGeeks",
      username: null,
      profileUrl: null,
      ratingOrRank: null,
      problemsSolved: null,
      highlights: null,
    },
  ],
};
