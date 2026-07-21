import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        404
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-text-primary">
        User not found
      </h1>
      <p className="mt-3 text-sm text-text-secondary">
        That GitHub username doesn’t exist, or the profile isn’t publicly
        reachable.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center rounded-xl bg-accent px-5 text-sm font-medium text-background hover:bg-accent-hover"
      >
        Import someone else
      </Link>
    </div>
  );
}
