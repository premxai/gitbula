"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Archive, ExternalLink, GitFork, Star } from "lucide-react";
import type { StarredRepository } from "@/types";
import { cn, formatDate, formatNumber, getLanguageColor } from "@/lib/utils";

export function RepositoryListItem({
  repository: repo,
  index = 0,
}: {
  repository: StarredRepository;
  index?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.24,
        delay: Math.min(index * 0.02, 0.25),
      }}
      className={cn(
        "group relative flex items-start gap-4 rounded-[22px] border border-border-subtle bg-white px-5 py-4 shadow-[0_12px_34px_-28px_rgba(35,27,75,0.36)]",
        "transition-all hover:-translate-y-0.5 hover:border-accent/25 hover:shadow-[0_18px_42px_-26px_rgba(68,54,128,0.3)] active:scale-[0.995]",
      )}
    >
      <a
        href={repo.htmlUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0 z-10 rounded-[22px]"
        aria-label={`Open ${repo.fullName} on GitHub`}
      />

      {repo.owner.avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={repo.owner.avatarUrl}
          alt=""
          width={32}
          height={32}
          className="mt-0.5 h-10 w-10 shrink-0 rounded-2xl border border-border-subtle"
        />
      ) : (
        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F3EFFF] font-mono text-[10px]">
          {repo.owner.login.slice(0, 2).toUpperCase()}
        </span>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[12px] font-medium text-text-muted">
              {repo.fullName}
            </p>
            <h3 className="truncate font-display text-[22px] font-medium leading-tight text-text-primary group-hover:text-accent">
              {repo.name}
            </h3>
          </div>
          <ExternalLink
            className="mt-1 h-3.5 w-3.5 shrink-0 text-text-muted opacity-0 group-hover:opacity-100 max-md:opacity-100"
            aria-hidden
          />
        </div>
        {repo.description ? (
          <p className="mt-1 line-clamp-1 text-[14px] text-[#4F5B73]">
            {repo.description}
          </p>
        ) : null}
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-muted">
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
            <span className="inline-flex items-center gap-1 text-amber-700">
              <Archive className="h-3 w-3" aria-hidden />
              Archived
            </span>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
