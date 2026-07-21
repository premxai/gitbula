"use client";

import { track } from "@vercel/analytics";
import {
  Building2,
  Check,
  Copy,
  ExternalLink,
  MapPin,
  RefreshCw,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { Collection } from "@/types";
import { cn, formatDate, formatNumber } from "@/lib/utils";

export function GitHubProfileHeader({ collection }: { collection: Collection }) {
  const { profile, repositories, refreshedAt } = collection;
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [pending, startTransition] = useTransition();

  async function copyLink() {
    const url = `${window.location.origin}/u/${profile.login}`;
    try {
      await navigator.clipboard.writeText(url);
      track("Permanent Link Copied");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  function refresh() {
    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <header className="raised-card flex flex-col gap-7 rounded-[30px] p-6 sm:flex-row sm:items-start sm:p-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={profile.avatarUrl}
        alt={`${profile.login}'s avatar`}
        width={96}
        height={96}
        className="h-24 w-24 rounded-[24px] border-4 border-white object-cover shadow-[0_16px_40px_-22px_rgba(32,24,76,0.55)]"
      />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl font-medium leading-none tracking-[-0.03em] text-text-primary sm:text-5xl">
              {profile.name ?? profile.login}
            </h1>
            <a
              href={profile.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent hover:text-accent-hover"
            >
              @{profile.login}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex h-11 touch-target items-center gap-2 rounded-2xl border border-border-subtle bg-white px-4 text-[14px] font-medium text-text-secondary shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent/30 hover:text-text-primary"
            >
              {copied ? (
                <Check className="h-4 w-4 text-signal" aria-hidden />
              ) : (
                <Copy className="h-4 w-4" aria-hidden />
              )}
              {copied ? "Copied" : "Copy permanent link"}
            </button>
            <button
              type="button"
              onClick={refresh}
              disabled={pending}
              className="inline-flex h-11 touch-target items-center gap-2 rounded-2xl border border-border-subtle bg-white px-4 text-[14px] font-medium text-text-secondary shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent/30 hover:text-text-primary disabled:opacity-60"
            >
              <RefreshCw
                className={cn("h-4 w-4", pending && "animate-spin")}
                aria-hidden
              />
              Refresh
            </button>
          </div>
        </div>

        {profile.bio ? (
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#4F5B73]">
            {profile.bio}
          </p>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-[#667085]">
          {profile.company ? (
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5" aria-hidden />
              {profile.company}
            </span>
          ) : null}
          {profile.location ? (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              {profile.location}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" aria-hidden />
            {formatNumber(profile.followers)} followers
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <StatPill
            label="Starred"
            value={formatNumber(repositories.length)}
          />
          <StatPill label="Updated" value={formatDate(refreshedAt)} />
          <StatPill
            label="Repos"
            value={formatNumber(profile.publicRepos)}
          />
        </div>
      </div>
    </header>
  );
}

function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-[96px] rounded-2xl border border-border-subtle bg-[#F8F5FF] px-4 py-3">
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#77829A]">
        {label}
      </p>
      <p className="mt-1 font-display text-xl font-medium text-text-primary">
        {value}
      </p>
    </div>
  );
}
