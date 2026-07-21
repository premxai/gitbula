import { NextResponse } from "next/server";
import { z } from "zod";
import { normalizeGitHubInput } from "@/lib/github/normalize-input";
import {
  fetchStarredCollection,
  GitHubError,
} from "@/lib/github/fetch-starred-repositories";

const bodySchema = z.object({
  input: z.string().min(1),
});

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Provide an `input` string with a GitHub username or URL." },
      { status: 400 },
    );
  }

  const normalized = normalizeGitHubInput(parsed.data.input);
  if (!normalized.success) {
    return NextResponse.json({ error: normalized.error }, { status: 400 });
  }

  try {
    const collection = await fetchStarredCollection(normalized.username);
    return NextResponse.json({
      username: collection.username,
      count: collection.repositories.length,
      collection,
    });
  } catch (error) {
    if (error instanceof GitHubError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status === 404 ? 404 : 502 },
      );
    }
    return NextResponse.json(
      { error: "Unexpected server error." },
      { status: 500 },
    );
  }
}
