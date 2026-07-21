"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-border-subtle bg-surface-1 text-accent">
        <AlertTriangle className="h-6 w-6" aria-hidden />
      </div>
      <h1 className="font-display text-2xl font-semibold text-text-primary">
        Couldn’t load this nebula
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-text-secondary">
        {error.message ||
          "GitHub returned an unexpected error. Try again in a moment."}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-11 items-center rounded-xl bg-accent px-5 text-sm font-medium text-background hover:bg-accent-hover"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-xl border border-border-subtle bg-surface-1 px-5 text-sm text-text-secondary hover:border-border-strong"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
