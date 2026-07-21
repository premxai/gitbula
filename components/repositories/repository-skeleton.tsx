export function RepositorySkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse-soft rounded-2xl border border-border-subtle bg-surface-1 p-5"
        >
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-surface-2" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-24 rounded bg-surface-2" />
              <div className="h-4 w-36 rounded bg-surface-2" />
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <div className="h-3 w-full rounded bg-surface-2" />
            <div className="h-3 w-4/5 rounded bg-surface-2" />
            <div className="h-3 w-3/5 rounded bg-surface-2" />
          </div>
          <div className="mt-4 flex gap-2">
            <div className="h-5 w-14 rounded bg-surface-2" />
            <div className="h-5 w-14 rounded bg-surface-2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="animate-pulse-soft flex flex-col gap-6 sm:flex-row sm:items-start">
      <div className="h-20 w-20 rounded-2xl bg-surface-2" />
      <div className="flex-1 space-y-3">
        <div className="h-7 w-48 rounded bg-surface-2" />
        <div className="h-4 w-32 rounded bg-surface-2" />
        <div className="h-4 w-full max-w-md rounded bg-surface-2" />
        <div className="flex gap-3 pt-2">
          <div className="h-8 w-24 rounded-lg bg-surface-2" />
          <div className="h-8 w-24 rounded-lg bg-surface-2" />
        </div>
      </div>
    </div>
  );
}
