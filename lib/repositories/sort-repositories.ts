import type { SortOption, StarredRepository } from "@/types";

export function sortRepositories(
  repositories: StarredRepository[],
  sort: SortOption,
): StarredRepository[] {
  const sorted = [...repositories];

  switch (sort) {
    case "recently-starred":
      return sorted.sort((a, b) => {
        const aTime = a.starredAt ? Date.parse(a.starredAt) : 0;
        const bTime = b.starredAt ? Date.parse(b.starredAt) : 0;
        if (aTime !== bTime) return bTime - aTime;
        return Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
      });
    case "recently-updated":
      return sorted.sort(
        (a, b) => Date.parse(b.pushedAt) - Date.parse(a.pushedAt),
      );
    case "most-starred":
      return sorted.sort((a, b) => b.stars - a.stars);
    case "most-forked":
      return sorted.sort((a, b) => b.forks - a.forks);
    case "name-asc":
      return sorted.sort((a, b) =>
        a.fullName.localeCompare(b.fullName, undefined, {
          sensitivity: "base",
        }),
      );
    case "name-desc":
      return sorted.sort((a, b) =>
        b.fullName.localeCompare(a.fullName, undefined, {
          sensitivity: "base",
        }),
      );
    default:
      return sorted;
  }
}
