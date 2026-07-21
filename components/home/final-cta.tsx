import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCta() {
  return (
    <section className="bg-[#FFFDF8] px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-16">
      <div className="container-editorial">
        <div className="relative overflow-hidden rounded-[20px] border border-border-subtle">
          <div className="absolute inset-0">
            <Image
              src="/images/gitbula-dawn-nebula.webp"
              alt=""
              fill
              className="object-cover object-[center_78%]"
              sizes="(max-width: 1320px) 100vw, 1320px"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFF9F3]/80 via-[#FFF9F3]/35 to-[#15223D]/20" />
          </div>

          <div className="relative flex min-h-[210px] flex-col items-start justify-center gap-6 px-8 py-10 text-left sm:flex-row sm:items-center sm:justify-between sm:px-12">
            <div>
              <h2 className="font-display text-[clamp(2.25rem,4vw,3.25rem)] font-light leading-[1.05] tracking-[-0.02em] text-[#15223D]">
                Ready to open your Gitbula?
              </h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#4F5B73]">
                Enter your username to open a permanent, searchable collection
                you can bookmark and share.
              </p>
            </div>
            <Link
              href="/#observe"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-[15px] font-semibold text-white transition-all hover:scale-[1.02] hover:bg-accent-hover"
            >
              Open your Gitbula
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
