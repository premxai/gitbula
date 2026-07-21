export type StarredRepository = {
  id: number;
  owner: { login: string; avatarUrl: string };
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepageUrl: string | null;
  language: string | null;
  topics: string[];
  generatedTags: string[];
  category: Category;
  stars: number;
  forks: number;
  openIssues: number;
  license: string | null;
  isArchived: boolean;
  isFork: boolean;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  starredAt?: string;
};

export type GitHubProfile = {
  login: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  htmlUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  location: string | null;
  company: string | null;
  blog: string | null;
  twitterUsername: string | null;
};

export type Collection = {
  username: string;
  profile: GitHubProfile;
  repositories: StarredRepository[];
  importedAt: string;
  refreshedAt: string;
};

export type SortOption =
  | "recently-starred"
  | "recently-updated"
  | "most-starred"
  | "most-forked"
  | "name-asc"
  | "name-desc";

export type ViewMode = "grid" | "list";

export type Category =
  | "All"
  | "AI & ML"
  | "Developer Tools"
  | "Frontend"
  | "Backend"
  | "Infrastructure"
  | "DevOps"
  | "CLI"
  | "Data"
  | "Mobile"
  | "Security"
  | "Design & UI"
  | "Productivity"
  | "Web3"
  | "Game Development"
  | "Learning Resources"
  | "Other";

export const CATEGORIES: Category[] = [
  "All",
  "AI & ML",
  "Developer Tools",
  "Frontend",
  "Backend",
  "Infrastructure",
  "DevOps",
  "CLI",
  "Data",
  "Mobile",
  "Security",
  "Design & UI",
  "Productivity",
  "Web3",
  "Game Development",
  "Learning Resources",
  "Other",
];

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "recently-starred", label: "Recently starred" },
  { value: "recently-updated", label: "Recently updated" },
  { value: "most-starred", label: "Most starred" },
  { value: "most-forked", label: "Most forked" },
  { value: "name-asc", label: "Name A–Z" },
  { value: "name-desc", label: "Name Z–A" },
];
