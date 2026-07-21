import type { Category } from "@/types";

const KEYWORD_MAP: Record<string, Category> = {
  "machine-learning": "AI & ML",
  llm: "AI & ML",
  transformers: "AI & ML",
  ai: "AI & ML",
  neural: "AI & ML",
  pytorch: "AI & ML",
  tensorflow: "AI & ML",
  huggingface: "AI & ML",
  openai: "AI & ML",
  gpt: "AI & ML",
  langchain: "AI & ML",
  diffusion: "AI & ML",
  react: "Frontend",
  nextjs: "Frontend",
  next: "Frontend",
  vue: "Frontend",
  svelte: "Frontend",
  angular: "Frontend",
  frontend: "Frontend",
  tailwind: "Frontend",
  css: "Frontend",
  ui: "Design & UI",
  docker: "DevOps",
  kubernetes: "DevOps",
  terraform: "DevOps",
  ci: "DevOps",
  cd: "DevOps",
  "github-actions": "DevOps",
  ansible: "DevOps",
  helm: "DevOps",
  cli: "CLI",
  terminal: "CLI",
  "command-line": "CLI",
  shell: "CLI",
  database: "Data",
  sql: "Data",
  postgres: "Data",
  postgresql: "Data",
  mongodb: "Data",
  redis: "Data",
  elasticsearch: "Data",
  clickhouse: "Data",
  ios: "Mobile",
  android: "Mobile",
  "react-native": "Mobile",
  flutter: "Mobile",
  swift: "Mobile",
  kotlin: "Mobile",
  security: "Security",
  auth: "Security",
  oauth: "Security",
  jwt: "Security",
  cryptography: "Security",
  design: "Design & UI",
  figma: "Design & UI",
  "design-system": "Design & UI",
  "component-library": "Design & UI",
  productivity: "Productivity",
  note: "Productivity",
  todo: "Productivity",
  task: "Productivity",
  calendar: "Productivity",
  blockchain: "Web3",
  ethereum: "Web3",
  solidity: "Web3",
  web3: "Web3",
  "smart-contract": "Web3",
  game: "Game Development",
  unity: "Game Development",
  unreal: "Game Development",
  godot: "Game Development",
  awesome: "Learning Resources",
  tutorial: "Learning Resources",
  course: "Learning Resources",
  learn: "Learning Resources",
  roadmap: "Learning Resources",
  backend: "Backend",
  api: "Backend",
  graphql: "Backend",
  express: "Backend",
  fastapi: "Backend",
  nestjs: "Backend",
  infrastructure: "Infrastructure",
  aws: "Infrastructure",
  gcp: "Infrastructure",
  azure: "Infrastructure",
  cloud: "Infrastructure",
  vscode: "Developer Tools",
  eslint: "Developer Tools",
  prettier: "Developer Tools",
  webpack: "Developer Tools",
  vite: "Developer Tools",
  bundler: "Developer Tools",
  linter: "Developer Tools",
  debugger: "Developer Tools",
};

const LANGUAGE_CATEGORY: Record<string, Category> = {
  TypeScript: "Frontend",
  JavaScript: "Frontend",
  CSS: "Frontend",
  HTML: "Frontend",
  Vue: "Frontend",
  Svelte: "Frontend",
  Python: "Backend",
  Go: "Backend",
  Rust: "Infrastructure",
  Java: "Backend",
  Ruby: "Backend",
  PHP: "Backend",
  Swift: "Mobile",
  Kotlin: "Mobile",
  Dart: "Mobile",
  Shell: "CLI",
  Dockerfile: "DevOps",
  HCL: "Infrastructure",
  Solidity: "Web3",
  Elixir: "Backend",
};

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+\s-]/g, " ")
    .split(/[\s/_-]+/)
    .filter(Boolean);
}

export function categorizeRepository(input: {
  name: string;
  description: string | null;
  language: string | null;
  topics: string[];
}): { category: Category; generatedTags: string[] } {
  const corpus = [
    ...input.topics.map((t) => t.toLowerCase()),
    ...tokenize(input.name),
    ...tokenize(input.description ?? ""),
  ];

  const scores = new Map<Category, number>();
  const matchedTags = new Set<string>();

  for (const token of corpus) {
    const category = KEYWORD_MAP[token];
    if (category) {
      scores.set(category, (scores.get(category) ?? 0) + 2);
      matchedTags.add(token);
    }
  }

  for (const topic of input.topics) {
    const key = topic.toLowerCase();
    const category = KEYWORD_MAP[key];
    if (category) {
      scores.set(category, (scores.get(category) ?? 0) + 3);
      matchedTags.add(key);
    }
  }

  if (input.language && LANGUAGE_CATEGORY[input.language]) {
    const category = LANGUAGE_CATEGORY[input.language];
    scores.set(category, (scores.get(category) ?? 0) + 1);
  }

  let best: Category = "Other";
  let bestScore = 0;
  for (const [category, score] of scores) {
    if (score > bestScore) {
      best = category;
      bestScore = score;
    }
  }

  const generatedTags = Array.from(matchedTags).slice(0, 8);
  return { category: best, generatedTags };
}
