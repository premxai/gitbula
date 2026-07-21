import type {
  GitHubStarredItem,
  GitHubStarredRepoResponse,
  GitHubUserResponse,
} from "./github-types";

const GITHUB_API_BASE = "https://api.github.com";
const PER_PAGE = 100;
const MAX_PAGES = 30;

type StarredEnvelope = {
  starred_at: string;
  repo: GitHubStarredRepoResponse;
};

function getHeaders(accept: string): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: accept,
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "Gitbula",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

export class GitHubError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    this.name = "GitHubError";
  }
}

async function githubFetch<T>(path: string, accept: string): Promise<T> {
  const response = await fetch(`${GITHUB_API_BASE}${path}`, {
    headers: getHeaders(accept),
    next: { revalidate: 300 },
  });

  if (response.status === 404) {
    throw new GitHubError("GitHub user not found.", 404);
  }

  if (response.status === 403 || response.status === 429) {
    throw new GitHubError(
      "GitHub rate limit reached. Add a GITHUB_TOKEN or try again later.",
      response.status,
    );
  }

  if (!response.ok) {
    throw new GitHubError(
      `GitHub API error (${response.status}).`,
      response.status,
    );
  }

  return response.json() as Promise<T>;
}

export async function fetchGitHubProfile(
  username: string,
): Promise<GitHubUserResponse> {
  return githubFetch<GitHubUserResponse>(
    `/users/${encodeURIComponent(username)}`,
    "application/vnd.github+json",
  );
}

function isStarredEnvelope(item: unknown): item is StarredEnvelope {
  return (
    typeof item === "object" &&
    item !== null &&
    "repo" in item &&
    typeof (item as StarredEnvelope).repo === "object"
  );
}

export async function fetchStarredRepositories(
  username: string,
): Promise<GitHubStarredItem[]> {
  const all: GitHubStarredItem[] = [];

  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const path = `/users/${encodeURIComponent(username)}/starred?per_page=${PER_PAGE}&page=${page}`;
    const batch = await githubFetch<unknown[]>(
      path,
      "application/vnd.github.star+json",
    );

    if (!Array.isArray(batch) || batch.length === 0) break;

    for (const item of batch) {
      if (isStarredEnvelope(item)) {
        all.push({ ...item.repo, starred_at: item.starred_at });
      } else {
        all.push(item as GitHubStarredItem);
      }
    }

    if (batch.length < PER_PAGE) break;
  }

  return all;
}
