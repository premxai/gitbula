import Link from "next/link";
import { LogoMark } from "@/components/logo-mark";

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.77.42-1.31.76-1.61-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.62-5.47 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-[#FFFDF8]">
      <div className="container-editorial flex flex-col gap-8 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex items-center gap-2 font-display text-[26px] font-medium text-[#10256F]">
            <LogoMark className="h-10 w-10 shrink-0" />
            <span>Gitbula</span>
          </p>
          <p className="mt-1 text-[14px] text-text-muted">
            The nebula of your GitHub stars.
          </p>
        </div>

        <nav aria-label="Footer" className="flex items-center gap-8 text-[14px] text-text-secondary">
          <Link href="/">Home</Link>
          <Link href="/#observe">Explore stars</Link>
          <a href="https://docs.github.com/en/rest" target="_blank" rel="noopener noreferrer">
            GitHub API
          </a>
        </nav>

        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-black/[0.04] hover:text-text-primary"
        >
          <GitHubMark className="h-[18px] w-[18px]" />
        </a>
      </div>
    </footer>
  );
}
