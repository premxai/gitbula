"use client";

import { track } from "@vercel/analytics";
import { useCallback, useEffect, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type {
  Category,
  Collection,
  SortOption,
  ViewMode,
} from "@/types";
import { GitHubProfileHeader } from "@/components/profile/github-profile-header";
import { RepositoryToolbar } from "@/components/repositories/repository-toolbar";
import { RepositoryGrid } from "@/components/repositories/repository-grid";
import { RepositoryList } from "@/components/repositories/repository-list";
import { RepositoryEmptyState } from "@/components/repositories/repository-empty-state";
import {
  collectCategories,
  collectLanguages,
  collectTopics,
  filterRepositories,
} from "@/lib/repositories/filter-repositories";
import { sortRepositories } from "@/lib/repositories/sort-repositories";

const SORT_VALUES: SortOption[] = [
  "recently-starred",
  "recently-updated",
  "most-starred",
  "most-forked",
  "name-asc",
  "name-desc",
];

function parseSort(value: string | null): SortOption {
  if (value && SORT_VALUES.includes(value as SortOption)) {
    return value as SortOption;
  }
  return "recently-starred";
}

function parseView(value: string | null): ViewMode {
  return value === "list" ? "list" : "grid";
}

function parseList(value: string | null): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function CollectionPage({ collection }: { collection: Collection }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    track("Collection Viewed", {
      repositoryCount: collection.repositories.length,
    });
  }, [collection.repositories.length]);

  const query = searchParams.get("q") ?? "";
  const category = (searchParams.get("category") as Category | null) ?? "All";
  const selectedLanguages = parseList(searchParams.get("lang"));
  const selectedTopics = parseList(searchParams.get("topic"));
  const sort = parseSort(searchParams.get("sort"));
  const view = parseView(searchParams.get("view"));

  const updateParams = useCallback(
    (patch: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(patch)) {
        if (!value) params.delete(key);
        else params.set(key, value);
      }
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const languages = useMemo(
    () => collectLanguages(collection.repositories),
    [collection.repositories],
  );
  const topics = useMemo(
    () => collectTopics(collection.repositories),
    [collection.repositories],
  );
  const categories = useMemo(
    () => collectCategories(collection.repositories),
    [collection.repositories],
  );

  const filtered = useMemo(() => {
    const next = filterRepositories(collection.repositories, {
      query,
      category,
      languages: selectedLanguages,
      topics: selectedTopics,
    });
    return sortRepositories(next, sort);
  }, [
    collection.repositories,
    query,
    category,
    selectedLanguages,
    selectedTopics,
    sort,
  ]);

  function clearFilters() {
    updateParams({
      q: null,
      category: null,
      lang: null,
      topic: null,
    });
  }

  return (
    <section className="dashboard-dawn min-h-screen pb-20 pt-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <GitHubProfileHeader collection={collection} />

        <div className="mt-8 space-y-6 rounded-[30px] border border-white/70 bg-white/45 p-4 shadow-[0_28px_70px_-48px_rgba(42,31,88,0.4)] sm:p-6">
        <RepositoryToolbar
          query={query}
          category={category}
          languages={languages}
          selectedLanguages={selectedLanguages}
          topics={topics}
          selectedTopics={selectedTopics}
          categories={categories}
          sort={sort}
          view={view}
          resultCount={filtered.length}
          totalCount={collection.repositories.length}
          onQueryChange={(value) => updateParams({ q: value || null })}
          onCategoryChange={(value) =>
            updateParams({ category: value === "All" ? null : value })
          }
          onLanguagesChange={(value) =>
            updateParams({ lang: value.length ? value.join(",") : null })
          }
          onTopicsChange={(value) =>
            updateParams({ topic: value.length ? value.join(",") : null })
          }
          onSortChange={(value) =>
            updateParams({
              sort: value === "recently-starred" ? null : value,
            })
          }
          onViewChange={(value) =>
            updateParams({ view: value === "grid" ? null : value })
          }
        />

        {collection.repositories.length === 0 ? (
          <RepositoryEmptyState variant="no-repos" />
        ) : filtered.length === 0 ? (
          <RepositoryEmptyState variant="no-matches" onClear={clearFilters} />
        ) : view === "list" ? (
          <RepositoryList repositories={filtered} />
        ) : (
          <RepositoryGrid repositories={filtered} />
        )}
        </div>
      </div>
    </section>
  );
}
