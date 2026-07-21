import type { StarredRepository } from "@/types";
import type { GitHubStarredItem } from "@/lib/github/github-types";
import { categorizeRepository } from "./categorize-repository";

export function normalizeRepository(
  raw: GitHubStarredItem,
): StarredRepository {
  const topics = raw.topics ?? [];
  const { category, generatedTags } = categorizeRepository({
    name: raw.name,
    description: raw.description,
    language: raw.language,
    topics,
  });

  return {
    id: raw.id,
    owner: {
      login: raw.owner.login,
      avatarUrl: raw.owner.avatar_url,
    },
    name: raw.name,
    fullName: raw.full_name,
    description: raw.description,
    htmlUrl: raw.html_url,
    homepageUrl: raw.homepage || null,
    language: raw.language,
    topics,
    generatedTags,
    category,
    stars: raw.stargazers_count,
    forks: raw.forks_count,
    openIssues: raw.open_issues_count,
    license: raw.license?.spdx_id ?? null,
    isArchived: raw.archived,
    isFork: raw.fork,
    createdAt: raw.created_at,
    updatedAt: raw.updated_at,
    pushedAt: raw.pushed_at,
    starredAt: raw.starred_at,
  };
}
