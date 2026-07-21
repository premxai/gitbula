import type { StarredRepository } from "@/types";
import { RepositoryListItem } from "./repository-list-item";

export function RepositoryList({
  repositories,
}: {
  repositories: StarredRepository[];
}) {
  return (
    <div className="flex flex-col gap-2">
      {repositories.map((repo, index) => (
        <RepositoryListItem key={repo.id} repository={repo} index={index} />
      ))}
    </div>
  );
}
