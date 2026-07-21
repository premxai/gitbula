"use client";

import { track } from "@vercel/analytics";
import { useRouter } from "next/navigation";
import { useId, useState, useTransition, type FormEvent } from "react";
import { ArrowRight, Loader2, Lock } from "lucide-react";
import { normalizeGitHubInput } from "@/lib/github/normalize-input";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  autoFocus?: boolean;
};

export function HeroConnectForm({
  className,
  autoFocus = true,
}: Props) {
  const router = useRouter();
  const inputId = useId();
  const errorId = useId();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const trimmed = value.trim();
  const hasUsername = trimmed.length > 0;

  function openUsername(raw: string) {
    const result = normalizeGitHubInput(raw);
    if (!result.success) {
      setError(result.error);
      return;
    }
    setError(null);
    track("Username Search", { source: "hero" });
    startTransition(() => {
      router.push(`/u/${result.username}`);
    });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hasUsername) {
      setError("Enter a GitHub username to open its nebula.");
      return;
    }
    openUsername(trimmed);
  }

  return (
    <div id="observe" className={cn("scroll-mt-28 w-full max-w-[560px]", className)}>
      <form onSubmit={onSubmit} noValidate>
        <label htmlFor={inputId} className="sr-only">
          GitHub username
        </label>
        <div className="flex overflow-hidden rounded-full border border-[rgba(18,24,40,0.08)] bg-white shadow-[0_1px_0_rgba(18,24,40,0.03)]">
          <input
            id={inputId}
            name="github"
            type="text"
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            autoFocus={autoFocus}
            placeholder="GitHub username"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (error) setError(null);
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className="h-[58px] min-w-0 flex-1 bg-transparent px-6 text-[17px] text-[#15223D] placeholder:text-[#77829A] focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
          />
          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-[58px] shrink-0 items-center gap-2 rounded-full bg-[#5D55E7] px-7 text-[17px] font-medium text-white transition-transform duration-200 hover:bg-[#5046D4] hover:scale-[1.02] disabled:opacity-70"
          >
            {pending ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : (
              <>
                Open your Gitbula
                <ArrowRight className="h-4 w-4" aria-hidden />
              </>
            )}
          </button>
        </div>
        {error ? (
          <p id={errorId} role="alert" className="mt-3 text-base text-red-600">
            {error}
          </p>
        ) : null}
      </form>

      <p className="mt-4 flex items-start gap-2.5 rounded-2xl bg-white/55 px-3 py-2 text-[15px] leading-relaxed text-[#4F5B73]">
        <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        <span>
          Enter any public GitHub username. Bookmark its page to return anytime.
        </span>
      </p>
    </div>
  );
}
