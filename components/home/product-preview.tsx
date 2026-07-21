import { Archive, ExternalLink, GitFork, Star } from "lucide-react";
import type { StarredRepository } from "@/types";
import { formatDate, formatNumber, getLanguageColor } from "@/lib/utils";

const PREVIEW_REPOS: StarredRepository[] = [
  {
    id: 1,
    owner: { login: "vercel", avatarUrl: "" },
    name: "next.js",
    fullName: "vercel/next.js",
    description:
      "The React framework for the web — production-grade routing, rendering, and data.",
    htmlUrl: "https://github.com/vercel/next.js",
    homepageUrl: "https://nextjs.org",
    language: "TypeScript",
    topics: ["react", "nextjs", "ssr", "framework"],
    generatedTags: ["react", "nextjs", "frontend"],
    category: "Frontend",
    stars: 128000,
    forks: 27000,
    openIssues: 2100,
    license: "MIT",
    isArchived: false,
    isFork: false,
    createdAt: "2016-10-05T00:00:00Z",
    updatedAt: "2026-07-18T00:00:00Z",
    pushedAt: "2026-07-18T00:00:00Z",
  },
  {
    id: 2,
    owner: { login: "openai", avatarUrl: "" },
    name: "whisper",
    fullName: "openai/whisper",
    description:
      "Robust speech recognition via large-scale weak supervision.",
    htmlUrl: "https://github.com/openai/whisper",
    homepageUrl: null,
    language: "Python",
    topics: ["ai", "speech", "whisper", "machine-learning"],
    generatedTags: ["ai", "machine-learning"],
    category: "AI & ML",
    stars: 76000,
    forks: 9000,
    openIssues: 120,
    license: "MIT",
    isArchived: false,
    isFork: false,
    createdAt: "2022-09-16T00:00:00Z",
    updatedAt: "2026-07-10T00:00:00Z",
    pushedAt: "2026-07-10T00:00:00Z",
  },
  {
    id: 3,
    owner: { login: "withastro", avatarUrl: "" },
    name: "astro",
    fullName: "withastro/astro",
    description:
      "The web framework for content-driven websites. Server islands, islands architecture.",
    htmlUrl: "https://github.com/withastro/astro",
    homepageUrl: "https://astro.build",
    language: "TypeScript",
    topics: ["astro", "static-site", "ssg"],
    generatedTags: ["frontend"],
    category: "Frontend",
    stars: 48000,
    forks: 2500,
    openIssues: 340,
    license: "MIT",
    isArchived: false,
    isFork: false,
    createdAt: "2021-03-15T00:00:00Z",
    updatedAt: "2026-07-15T00:00:00Z",
    pushedAt: "2026-07-15T00:00:00Z",
  },
];

function PreviewCard({ repo }: { repo: StarredRepository }) {
  return (
    <article className="rounded-2xl border border-border-subtle bg-surface-1 p-4 transition-colors hover:border-border-strong">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-xs text-text-muted">{repo.fullName}</p>
          <h3 className="mt-1 truncate font-display text-base font-semibold text-text-primary">
            {repo.name}
          </h3>
        </div>
        <ExternalLink
          className="h-4 w-4 shrink-0 text-text-muted"
          aria-hidden
        />
      </div>
      <p className="mt-2 line-clamp-2 text-sm text-text-secondary">
        {repo.description}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {repo.topics.slice(0, 3).map((topic) => (
          <span
            key={topic}
            className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent"
          >
            {topic}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-text-muted">
        {repo.language ? (
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: getLanguageColor(repo.language) }}
              aria-hidden
            />
            {repo.language}
          </span>
        ) : null}
        <span className="inline-flex items-center gap-1">
          <Star className="h-3 w-3" aria-hidden />
          {formatNumber(repo.stars)}
        </span>
        <span className="inline-flex items-center gap-1">
          <GitFork className="h-3 w-3" aria-hidden />
          {formatNumber(repo.forks)}
        </span>
        <span>{formatDate(repo.pushedAt)}</span>
        {repo.isArchived ? (
          <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
            <Archive className="h-3 w-3" aria-hidden />
            Archived
          </span>
        ) : null}
      </div>
    </article>
  );
}

export function ProductPreview() {
  return (
    <section className="pb-8 sm:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-border-strong bg-surface-1/80 shadow-card-hover backdrop-blur">
          <div className="flex items-center justify-between border-b border-border-subtle px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-accent-soft" />
              <div>
                <p className="font-display text-sm font-semibold text-text-primary">
                  @demo
                </p>
                <p className="text-xs text-text-muted">312 starred repos</p>
              </div>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <span className="rounded-lg border border-border-subtle px-3 py-1.5 text-xs text-text-secondary">
                Search stars…
              </span>
              <span className="rounded-lg bg-accent-soft px-3 py-1.5 text-xs text-accent">
                Frontend
              </span>
              <span className="rounded-lg border border-border-subtle px-3 py-1.5 text-xs text-text-secondary">
                AI & ML
              </span>
            </div>
          </div>
          <div className="grid gap-3 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
            {PREVIEW_REPOS.map((repo) => (
              <PreviewCard key={repo.id} repo={repo} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
