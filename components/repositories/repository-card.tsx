"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Archive,
  ExternalLink,
  GitFork,
  Star,
} from "lucide-react";
import type { StarredRepository } from "@/types";
import { cn, formatDate, formatNumber, getLanguageColor } from "@/lib/utils";

type Props = {
  repository: StarredRepository;
  index?: number;
};

export function RepositoryCard({ repository: repo, index = 0 }: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.28,
        delay: Math.min(index * 0.025, 0.3),
        ease: "easeOut",
      }}
      className={cn(
        "group relative flex h-full min-h-[285px] flex-col rounded-[24px] border border-border-subtle bg-white p-6 shadow-[0_16px_42px_-30px_rgba(35,27,75,0.38)]",
        "transition-[transform,border-color,box-shadow] duration-200",
        "hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_24px_52px_-28px_rgba(68,54,128,0.36)]",
        "active:scale-[0.99] max-md:hover:translate-y-0",
      )}
    >
      <a
        href={repo.htmlUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0 z-10 rounded-[24px]"
        aria-label={`Open ${repo.fullName} on GitHub`}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {repo.owner.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={repo.owner.avatarUrl}
              alt=""
              width={36}
              height={36}
              className="h-10 w-10 rounded-2xl border border-border-subtle"
            />
          ) : (
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F3EFFF] font-mono text-xs text-text-secondary">
              {repo.owner.login.slice(0, 2).toUpperCase()}
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate text-[12px] font-medium text-[#77829A]">
              {repo.owner.login}/{repo.name}
            </p>
            <h3 className="truncate font-display text-[24px] font-medium leading-tight text-text-primary transition-colors group-hover:text-accent">
              {repo.name}
            </h3>
          </div>
        </div>
        <ExternalLink
          className="h-4 w-4 shrink-0 text-text-muted opacity-0 transition-opacity group-hover:opacity-100 max-md:opacity-100"
          aria-hidden
        />
      </div>

      {repo.description ? (
        <p className="mt-4 line-clamp-3 text-[15px] leading-relaxed text-[#4F5B73]">
          {repo.description}
        </p>
      ) : (
        <p className="mt-3 text-sm italic text-text-muted">No description</p>
      )}

      <div className="mt-4 flex flex-wrap gap-1.5">
        {repo.topics.slice(0, 4).map((topic) => (
          <span
            key={topic}
            className="rounded-full border border-[#E8E2F5] bg-[#F7F4FC] px-2.5 py-1 text-[11px] text-[#655E78]"
          >
            {topic}
          </span>
        ))}
        {repo.topics.length > 4 ? (
          <span className="rounded-full bg-[#F7F4FC] px-2.5 py-1 text-[11px] text-text-muted">
            +{repo.topics.length - 4}
          </span>
        ) : null}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border-subtle pt-4 text-[12px] text-[#77829A]">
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
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-amber-700">
            <Archive className="h-3 w-3" aria-hidden />
            Archived
          </span>
        ) : null}
      </div>
    </motion.article>
  );
}
