import { ProfileSkeleton, RepositorySkeleton } from "@/components/repositories/repository-skeleton";

export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">
      <ProfileSkeleton />
      <div className="space-y-4">
        <div className="h-12 animate-pulse-soft rounded-xl bg-surface-2" />
        <div className="flex gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-9 w-20 animate-pulse-soft rounded-full bg-surface-2"
            />
          ))}
        </div>
      </div>
      <RepositorySkeleton />
    </div>
  );
}
