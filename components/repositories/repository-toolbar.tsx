"use client";

import {
  Check,
  ChevronDown,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { Category, SortOption, ViewMode } from "@/types";
import { SORT_OPTIONS } from "@/types";
import { cn, getLanguageColor } from "@/lib/utils";

type Props = {
  query: string;
  category: Category;
  languages: string[];
  selectedLanguages: string[];
  topics: string[];
  selectedTopics: string[];
  categories: Category[];
  sort: SortOption;
  view: ViewMode;
  resultCount: number;
  totalCount: number;
  onQueryChange: (value: string) => void;
  onCategoryChange: (value: Category) => void;
  onLanguagesChange: (value: string[]) => void;
  onTopicsChange: (value: string[]) => void;
  onSortChange: (value: SortOption) => void;
  onViewChange: (value: ViewMode) => void;
};

export function RepositoryToolbar(props: Props) {
  const {
    query,
    category,
    languages,
    selectedLanguages,
    topics,
    selectedTopics,
    categories,
    sort,
    view,
    resultCount,
    totalCount,
    onQueryChange,
    onCategoryChange,
    onLanguagesChange,
    onTopicsChange,
    onSortChange,
    onViewChange,
  } = props;

  const searchId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function toggleLanguage(language: string) {
    if (selectedLanguages.includes(language)) {
      onLanguagesChange(selectedLanguages.filter((l) => l !== language));
    } else {
      onLanguagesChange([...selectedLanguages, language]);
    }
  }

  function toggleTopic(topic: string) {
    if (selectedTopics.includes(topic)) {
      onTopicsChange(selectedTopics.filter((t) => t !== topic));
    } else {
      onTopicsChange([...selectedTopics, topic]);
    }
  }

  const activeFilterCount =
    selectedLanguages.length +
    selectedTopics.length +
    (category !== "All" ? 1 : 0);

  return (
    <div className="space-y-5 rounded-[24px] border border-border-subtle bg-white p-4 shadow-[0_14px_38px_-30px_rgba(35,27,75,0.35)] sm:p-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative min-w-0 flex-1">
          <label htmlFor={searchId} className="sr-only">
            Search starred repositories
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
            aria-hidden
          />
          <input
            ref={inputRef}
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search stars…"
            className="h-[52px] w-full rounded-2xl border border-border-subtle bg-[#FAF8FC] py-3 pl-10 pr-16 text-[15px] text-text-primary placeholder:text-[#8A8497] focus:border-accent/35"
          />
          <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-lg border border-border-subtle bg-white px-2 py-1 font-mono text-[10px] text-text-muted sm:inline">
            ⌘K
          </kbd>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="inline-flex h-12 touch-target flex-1 items-center justify-center gap-2 rounded-2xl border border-border-subtle bg-[#FAF8FC] px-4 text-sm font-medium text-text-secondary lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden />
            Filters
            {activeFilterCount > 0 ? (
              <span className="rounded-md bg-accent-soft px-1.5 py-0.5 text-xs text-accent">
                {activeFilterCount}
              </span>
            ) : null}
          </button>

          <div className="relative hidden sm:block">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={sortOpen}
              onClick={() => setSortOpen((v) => !v)}
              className="inline-flex h-12 touch-target items-center gap-2 rounded-2xl border border-border-subtle bg-[#FAF8FC] px-4 text-sm font-medium text-text-secondary"
            >
              {SORT_OPTIONS.find((o) => o.value === sort)?.label}
              <ChevronDown className="h-4 w-4" aria-hidden />
            </button>
            {sortOpen ? (
              <>
                <button
                  type="button"
                  className="fixed inset-0 z-40 cursor-default"
                  aria-label="Close sort menu"
                  onClick={() => setSortOpen(false)}
                />
                <ul
                  role="listbox"
                  className="absolute right-0 z-50 mt-2 min-w-[210px] overflow-hidden rounded-2xl border border-border-strong bg-white py-2 shadow-[0_20px_50px_-25px_rgba(35,27,75,0.4)]"
                >
                  {SORT_OPTIONS.map((option) => (
                    <li key={option.value} role="option" aria-selected={sort === option.value}>
                      <button
                        type="button"
                        className={cn(
                          "flex w-full items-center justify-between px-3 py-2.5 text-left text-sm",
                          sort === option.value
                            ? "bg-accent-soft text-accent"
                            : "text-text-secondary hover:bg-surface-2",
                        )}
                        onClick={() => {
                          onSortChange(option.value);
                          setSortOpen(false);
                        }}
                      >
                        {option.label}
                        {sort === option.value ? (
                          <Check className="h-4 w-4" aria-hidden />
                        ) : null}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>

          <div
            role="group"
            aria-label="View mode"
            className="inline-flex h-12 items-center rounded-2xl border border-border-subtle bg-[#FAF8FC] p-1"
          >
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={view === "grid"}
              onClick={() => onViewChange("grid")}
              className={cn(
                "touch-target inline-flex h-10 w-10 items-center justify-center rounded-lg",
                view === "grid"
                  ? "bg-accent-soft text-accent"
                  : "text-text-muted hover:text-text-primary",
              )}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={view === "list"}
              onClick={() => onViewChange("list")}
              className={cn(
                "touch-target inline-flex h-10 w-10 items-center justify-center rounded-lg",
                view === "list"
                  ? "bg-accent-soft text-accent"
                  : "text-text-muted hover:text-text-primary",
              )}
            >
              <List className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      <div className="hide-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onCategoryChange(item)}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-[13px] font-medium transition-colors",
              category === item
                ? "border-accent bg-accent-soft text-accent"
                : "border-border-subtle bg-white text-text-secondary hover:border-accent/25",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="hidden space-y-3 lg:block">
        {languages.length > 0 ? (
          <FilterChipRow
            label="Languages"
            items={languages.slice(0, 12)}
            selected={selectedLanguages}
            onToggle={toggleLanguage}
            renderDot={(item) => getLanguageColor(item)}
          />
        ) : null}
        {topics.length > 0 ? (
          <FilterChipRow
            label="Topics"
            items={topics.slice(0, 16)}
            selected={selectedTopics}
            onToggle={toggleTopic}
          />
        ) : null}
      </div>

      <p
        className="text-[13px] font-medium text-[#667085]"
        aria-live="polite"
      >
        Showing {resultCount.toLocaleString()} of {totalCount.toLocaleString()}{" "}
        repositories
      </p>

      {filtersOpen ? (
        <MobileFilterSheet
          languages={languages}
          selectedLanguages={selectedLanguages}
          topics={topics}
          selectedTopics={selectedTopics}
          sort={sort}
          onToggleLanguage={toggleLanguage}
          onToggleTopic={toggleTopic}
          onSortChange={onSortChange}
          onClose={() => setFiltersOpen(false)}
          onClear={() => {
            onLanguagesChange([]);
            onTopicsChange([]);
            onCategoryChange("All");
          }}
        />
      ) : null}
    </div>
  );
}

function FilterChipRow({
  label,
  items,
  selected,
  onToggle,
  renderDot,
}: {
  label: string;
  items: string[];
  selected: string[];
  onToggle: (item: string) => void;
  renderDot?: (item: string) => string;
}) {
  return (
    <div>
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const active = selected.includes(item);
          return (
            <button
              key={item}
              type="button"
              onClick={() => onToggle(item)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                active
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-border-subtle bg-[#FAF8FC] text-text-secondary hover:border-accent/25",
              )}
            >
              {renderDot ? (
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: renderDot(item) }}
                  aria-hidden
                />
              ) : null}
              {item}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MobileFilterSheet({
  languages,
  selectedLanguages,
  topics,
  selectedTopics,
  sort,
  onToggleLanguage,
  onToggleTopic,
  onSortChange,
  onClose,
  onClear,
}: {
  languages: string[];
  selectedLanguages: string[];
  topics: string[];
  selectedTopics: string[];
  sort: SortOption;
  onToggleLanguage: (value: string) => void;
  onToggleTopic: (value: string) => void;
  onSortChange: (value: SortOption) => void;
  onClose: () => void;
  onClear: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        className="absolute inset-0 bg-black/50"
        aria-label="Close filters"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Filters and sort"
        className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl border border-border-strong bg-surface-1 p-5 shadow-card-hover"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Filters</h2>
          <button
            type="button"
            onClick={onClose}
            className="touch-target inline-flex items-center justify-center rounded-lg text-text-muted"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <label className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
          Sort
        </label>
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="mb-5 h-12 w-full rounded-xl border border-border-subtle bg-surface-2 px-3 text-sm"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <FilterChipRow
          label="Languages"
          items={languages.slice(0, 16)}
          selected={selectedLanguages}
          onToggle={onToggleLanguage}
          renderDot={(item) => getLanguageColor(item)}
        />
        <div className="mt-5">
          <FilterChipRow
            label="Topics"
            items={topics.slice(0, 20)}
            selected={selectedTopics}
            onToggle={onToggleTopic}
          />
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onClear}
            className="h-12 flex-1 rounded-xl border border-border-subtle text-sm text-text-secondary"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={onClose}
            className="h-12 flex-1 rounded-xl bg-accent text-sm font-medium text-background"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}
