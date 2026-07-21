"use client";

import type { LucideIcon } from "lucide-react";

type CapabilityCardProps = {
  icon: LucideIcon;
  title: string;
  body: string;
  tone: string;
  index: number;
};

export function CapabilityCard({
  icon: Icon,
  title,
  body,
  tone,
}: CapabilityCardProps) {
  return (
    <li
      className="raised-card flex min-h-[240px] flex-col rounded-[26px] p-7 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-accent/35 hover:[box-shadow:var(--card-shadow-hover)] sm:p-8"
    >
      <div
        className={`mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full ${tone}`}
      >
        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
      </div>
      <h3 className="font-display text-[26px] font-normal leading-tight tracking-[-0.02em] text-text-primary">
        {title}
      </h3>
      <p className="mt-3 text-[16px] leading-relaxed text-[#4F5B73]">
        {body}
      </p>
    </li>
  );
}
