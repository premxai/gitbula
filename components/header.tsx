import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LogoMark } from "@/components/logo-mark";

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="container-editorial flex h-[76px] items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-[#10256F]"
          aria-label="Gitbula home"
        >
          <LogoMark className="h-10 w-10 shrink-0" />
          <span className="font-display text-[29px] font-medium tracking-[-0.035em]">
            Gitbula
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 rounded-full border border-white/45 bg-white/45 px-6 py-2.5 text-[15px] font-semibold text-[#15223D] shadow-[0_8px_24px_-18px_rgba(21,34,61,0.5)] backdrop-blur-md md:flex"
        >
          <Link href="/#features" className="transition-colors hover:text-[#5D55E7]">
            Features
          </Link>
          <Link href="/#how-it-works" className="transition-colors hover:text-[#5D55E7]">
            How it works
          </Link>
          <Link href="/#observe" className="transition-colors hover:text-[#5D55E7]">
            Explore
          </Link>
        </nav>

        <Link
          href="/#observe"
          className="inline-flex h-[44px] items-center gap-2 rounded-[18px] bg-[#5D55E7] px-5 text-[15px] font-semibold text-white transition-all hover:scale-[1.02] hover:bg-[#5046D4]"
        >
          Open your Gitbula
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </header>
  );
}
