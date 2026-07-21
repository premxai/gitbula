"use client";

import { Link2, RefreshCw, Shield, SlidersHorizontal } from "lucide-react";

const BENEFITS = [
  { icon: RefreshCw, label: "Always in sync" },
  { icon: Shield, label: "Private by default" },
  { icon: Link2, label: "Permanent links" },
  { icon: SlidersHorizontal, label: "Search with filters" },
] as const;

export function BenefitsRibbon() {
  return (
    <section id="how-it-works" className="relative z-20 scroll-mt-24 bg-[#F7F3EE] px-5 py-10 sm:px-8 sm:py-12">
      <div className="container-editorial">
        <div className="raised-card flex flex-wrap items-center justify-between gap-x-8 gap-y-5 rounded-[28px] px-8 py-5 sm:px-12">
          {BENEFITS.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex min-w-[140px] flex-1 items-center justify-center gap-3 sm:min-w-0 sm:justify-start"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-accent">
                <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="text-[16px] font-medium tracking-[-0.01em] text-text-primary sm:text-[17px]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
