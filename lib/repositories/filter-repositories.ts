import type { Category, StarredRepository } from "@/types";

export type RepositoryFilters = {
  query?: string;
  category?: Category;
  languages?: string[];
  topics?: string[];
};

export function filterRepositories(
  repositories: StarredRepository[],
  filters: RepositoryFilters,
): StarredRepository[] {
  const query = filters.query?.trim().toLowerCase() ?? "";
  const category = filters.category && filters.category !== "All"
    ? filters.category
    : null;
  const languages = (filters.languages ?? []).map((l) => l.toLowerCase());
  const topics = (filters.topics ?? []).map((t) => t.toLowerCase());

  return repositories.filter((repo) => {
    if (category && repo.category !== category) return false;

    if (languages.length > 0) {
      if (!repo.language || !languages.includes(repo.language.toLowerCase())) {
        return false;
      }
    }

    if (topics.length > 0) {
      const repoTopics = repo.topics.map((t) => t.toLowerCase());
      if (!topics.every((t) => repoTopics.includes(t))) return false;
    }

    if (!query) return true;

    const haystack = [
      repo.name,
      repo.fullName,
      repo.owner.login,
      repo.description ?? "",
      repo.language ?? "",
      ...repo.topics,
      ...repo.generatedTags,
      repo.category,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });
}

export function collectLanguages(
  repositories: StarredRepository[],
): string[] {
  const counts = new Map<string, number>();
  for (const repo of repositories) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([language]) => language);
}

export function collectTopics(
  repositories: StarredRepository[],
  limit = 24,
): string[] {
  const counts = new Map<string, number>();
  for (const repo of repositories) {
    for (const topic of repo.topics) {
      counts.set(topic, (counts.get(topic) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([topic]) => topic);
}

export function collectCategories(
  repositories: StarredRepository[],
): Category[] {
  const present = new Set<Category>();
  for (const repo of repositories) {
    present.add(repo.category);
  }
  return ["All", ...Array.from(present).sort()];
}
