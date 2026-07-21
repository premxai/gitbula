import type { Collection, GitHubProfile } from "@/types";
import {
  fetchGitHubProfile,
  fetchStarredRepositories,
  GitHubError,
} from "./client";
import type { GitHubUserResponse } from "./github-types";
import { normalizeRepository } from "@/lib/repositories/normalize-repository";

function normalizeProfile(raw: GitHubUserResponse): GitHubProfile {
  return {
    login: raw.login,
    name: raw.name,
    avatarUrl: raw.avatar_url,
    bio: raw.bio,
    htmlUrl: raw.html_url,
    publicRepos: raw.public_repos,
    followers: raw.followers,
    following: raw.following,
    location: raw.location,
    company: raw.company,
    blog: raw.blog || null,
    twitterUsername: raw.twitter_username,
  };
}

export async function fetchStarredCollection(
  username: string,
): Promise<Collection> {
  const [profileRaw, starredRaw] = await Promise.all([
    fetchGitHubProfile(username),
    fetchStarredRepositories(username),
  ]);

  const now = new Date().toISOString();
  const repositories = starredRaw.map(normalizeRepository);

  return {
    username: profileRaw.login,
    profile: normalizeProfile(profileRaw),
    repositories,
    importedAt: now,
    refreshedAt: now,
  };
}

export { GitHubError };
