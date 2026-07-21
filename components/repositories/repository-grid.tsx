import type { StarredRepository } from "@/types";
import { RepositoryCard } from "./repository-card";

export function RepositoryGrid({
  repositories,
}: {
  repositories: StarredRepository[];
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {repositories.map((repo, index) => (
        <RepositoryCard key={repo.id} repository={repo} index={index} />
      ))}
    </div>
  );
}
