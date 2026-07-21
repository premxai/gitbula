"use client";

import { useRouter } from "next/navigation";
import { useId, useState, useTransition, type FormEvent } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { normalizeGitHubInput } from "@/lib/github/normalize-input";
import { cn } from "@/lib/utils";

const EXAMPLES = ["vercel", "torvalds", "sindresorhus"] as const;

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.77.42-1.31.76-1.61-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.62-5.47 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

type Props = {
  className?: string;
  size?: "hero" | "compact";
  autoFocus?: boolean;
};

export function GitHubImportForm({
  className,
  size = "hero",
  autoFocus = false,
}: Props) {
  const router = useRouter();
  const inputId = useId();
  const errorId = useId();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function submitUsername(raw: string) {
    const result = normalizeGitHubInput(raw);
    if (!result.success) {
      setError(result.error);
      return;
    }
    setError(null);
    startTransition(() => {
      router.push(`/u/${result.username}`);
    });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitUsername(value);
  }

  const isHero = size === "hero";

  return (
    <div className={cn("w-full", className)}>
      <form onSubmit={onSubmit} noValidate className="w-full">
        <label htmlFor={inputId} className="sr-only">
          GitHub username or stars URL
        </label>
        <div
          className={cn(
            "flex flex-col gap-3 rounded-3xl border border-border-subtle bg-surface-1 p-1.5 shadow-float sm:flex-row sm:items-center sm:rounded-pill",
            isHero ? "sm:p-2" : "sm:p-1.5",
          )}
        >
          <div className="flex min-w-0 flex-1 items-center gap-3 px-4">
            <GitHubMark className="h-5 w-5 shrink-0 text-text-muted" />
            <input
              id={inputId}
              name="github"
              type="text"
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              autoFocus={autoFocus}
              placeholder="github.com/username?tab=stars"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError(null);
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : undefined}
              className={cn(
                "w-full bg-transparent text-text-primary placeholder:text-text-muted focus:outline-none",
                isHero ? "py-3 text-base sm:text-lg" : "py-2.5 text-sm",
              )}
            />
          </div>
          <button
            type="submit"
            disabled={pending}
            className={cn(
              "inline-flex touch-target items-center justify-center gap-2 rounded-pill bg-accent px-5 font-medium text-background transition-colors hover:bg-accent-hover disabled:opacity-70",
              isHero ? "h-12 text-base" : "h-11 text-sm",
            )}
          >
            {pending ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : (
              <Sparkles className="h-4 w-4" aria-hidden />
            )}
            {pending ? "Opening…" : "Open your Gitbula"}
          </button>
        </div>
        {error ? (
          <p
            id={errorId}
            role="alert"
            className="mt-3 text-sm text-red-500 dark:text-red-400"
          >
            {error}
          </p>
        ) : null}
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs uppercase tracking-[0.14em] text-text-muted">
          Try
        </span>
        {EXAMPLES.map((username) => (
          <button
            key={username}
            type="button"
            disabled={pending}
            onClick={() => {
              setValue(username);
              submitUsername(username);
            }}
            className="rounded-pill border border-border-subtle bg-surface-1 px-3.5 py-1.5 text-sm text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
          >
            @{username}
          </button>
        ))}
      </div>
    </div>
  );
}
