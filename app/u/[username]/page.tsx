import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CollectionPage } from "@/components/profile/collection-page";
import { RepositorySkeleton } from "@/components/repositories/repository-skeleton";
import {
  fetchStarredCollection,
  GitHubError,
} from "@/lib/github/fetch-starred-repositories";
import { absoluteUrl } from "@/lib/utils";

type PageProps = {
  params: Promise<{ username: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { username } = await params;
  const title = `${username}'s GitHub Stars`;
  const description = `Explore and search repositories starred by ${username} on GitHub.`;
  const url = absoluteUrl(`/u/${username}`);
  const image = absoluteUrl(`/u/${username}/opengraph-image`);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} · Gitbula`,
      description,
      url,
      type: "profile",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${username}'s GitHub star collection on Gitbula`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · Gitbula`,
      description,
      images: [image],
    },
  };
}

async function CollectionLoader({ username }: { username: string }) {
  try {
    const collection = await fetchStarredCollection(username);
    return <CollectionPage collection={collection} />;
  } catch (error) {
    if (error instanceof GitHubError && error.status === 404) {
      notFound();
    }
    throw error;
  }
}

export default async function UserCollectionPage({ params }: PageProps) {
  const { username } = await params;

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <RepositorySkeleton />
        </div>
      }
    >
      <CollectionLoader username={username} />
    </Suspense>
  );
}
