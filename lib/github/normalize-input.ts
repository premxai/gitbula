import { z } from "zod";

const USERNAME_PATTERN = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;

export const githubInputSchema = z
  .string()
  .trim()
  .min(1, "Enter a GitHub username or profile URL.")
  .transform((value) => value.replace(/^@/, "").trim())
  .superRefine((value, ctx) => {
    const username = extractUsername(value);
    if (!username) {
      ctx.addIssue({
        code: "custom",
        message:
          "Use a username, @handle, or GitHub profile / stars URL, not a repository link.",
      });
      return;
    }
    if (!USERNAME_PATTERN.test(username)) {
      ctx.addIssue({
        code: "custom",
        message: "That doesn’t look like a valid GitHub username.",
      });
    }
  })
  .transform((value) => extractUsername(value)!);

function extractUsername(raw: string): string | null {
  const input = raw.trim();
  if (!input) return null;

  if (!/[./]/.test(input) && !input.includes("?")) {
    return input.toLowerCase();
  }

  let urlText = input;
  if (!/^https?:\/\//i.test(urlText)) {
    if (/^(www\.)?github\.com\//i.test(urlText)) {
      urlText = `https://${urlText}`;
    } else {
      return null;
    }
  }

  try {
    const url = new URL(urlText);
    const host = url.hostname.replace(/^www\./i, "").toLowerCase();
    if (host !== "github.com") return null;

    const segments = url.pathname.split("/").filter(Boolean);
    if (segments.length === 0) return null;

    const reserved = new Set([
      "settings",
      "notifications",
      "explore",
      "marketplace",
      "topics",
      "trending",
      "collections",
      "events",
      "sponsors",
      "login",
      "join",
      "features",
      "pricing",
      "about",
      "orgs",
      "organizations",
      "search",
      "pulls",
      "issues",
      "codespaces",
      "copilot",
    ]);

    const candidate = segments[0];
    if (!candidate || reserved.has(candidate.toLowerCase())) return null;

    // Reject repository URLs: github.com/owner/repo
    if (segments.length >= 2 && !["followers", "following", "stars"].includes(segments[1])) {
      const second = segments[1].toLowerCase();
      if (!second.startsWith("?")) {
        // Allow ?tab=stars on profile; reject owner/repo paths
        if (!["repositories", "projects", "packages", "stars"].includes(second)) {
          return null;
        }
      }
    }

    return candidate.toLowerCase();
  } catch {
    return null;
  }
}

export function normalizeGitHubInput(input: string): {
  success: true;
  username: string;
} | {
  success: false;
  error: string;
} {
  const result = githubInputSchema.safeParse(input);
  if (!result.success) {
    const message = result.error.issues[0]?.message ?? "Invalid GitHub input.";
    return { success: false, error: message };
  }
  return { success: true, username: result.data };
}
