import { SearchX, StarOff } from "lucide-react";

export function RepositoryEmptyState({
  variant,
  onClear,
}: {
  variant: "no-repos" | "no-matches";
  onClear?: () => void;
}) {
  if (variant === "no-repos") {
    return (
      <div className="raised-card flex flex-col items-center rounded-[26px] px-6 py-20 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft text-accent">
          <StarOff className="h-6 w-6" aria-hidden />
        </span>
        <h2 className="mt-5 font-display text-3xl font-medium text-text-primary">
          No starred repositories
        </h2>
        <p className="mt-2 max-w-md text-[15px] leading-relaxed text-text-secondary">
          This GitHub user hasn’t starred any public repositories yet, or
          their stars aren’t publicly visible.
        </p>
      </div>
    );
  }

  return (
    <div className="raised-card flex flex-col items-center rounded-[26px] px-6 py-20 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft text-accent">
        <SearchX className="h-6 w-6" aria-hidden />
      </span>
      <h2 className="mt-5 font-display text-3xl font-medium text-text-primary">
        No matching repositories
      </h2>
      <p className="mt-2 max-w-md text-[15px] leading-relaxed text-text-secondary">
        Try a broader search or clear filters to see the full collection.
      </p>
      {onClear ? (
        <button
          type="button"
          onClick={onClear}
          className="mt-6 touch-target rounded-2xl bg-accent px-5 text-sm font-medium text-white hover:bg-accent-hover"
        >
          Clear filters
        </button>
      ) : null}
    </div>
  );
}
