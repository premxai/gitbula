"use client";

import {
  FolderTree,
  Link2,
  Search,
  Shield,
  Sun,
  Zap,
} from "lucide-react";
import { CapabilityCard } from "@/components/capability-card";

const FEATURES = [
  {
    icon: Search,
    title: "Search everything",
    body: "Query across names, owners, descriptions, languages, topics, and generated tags in one pass.",
    tone: "bg-[#EDE9FE] text-[#6E63F8]",
  },
  {
    icon: FolderTree,
    title: "Automatic organization",
    body: "Deterministic categories from topics, language, and keywords. No AI on every page load.",
    tone: "bg-[#DBEAFE] text-[#3B82F6]",
  },
  {
    icon: Link2,
    title: "Permanent links",
    body: "Every collection lives at /u/username. Bookmark it and skip the homepage forever.",
    tone: "bg-[#D1FAE5] text-[#059669]",
  },
  {
    icon: Zap,
    title: "Built for thousands",
    body: "Paginated GitHub fetches and responsive grid/list views stay fast as libraries grow.",
    tone: "bg-[#FFEDD5] text-[#EA580C]",
  },
  {
    icon: Sun,
    title: "Calm by design",
    body: "Soft dawn surfaces, quiet type, and generous space. Built to feel expensive, not loud.",
    tone: "bg-[#FCE7F3] text-[#DB2777]",
  },
  {
    icon: Shield,
    title: "You own it",
    body: "Public stars only. No write access. Your nebula stays yours. Share when you want.",
    tone: "bg-[#E0E7FF] text-[#4F46E5]",
  },
] as const;

export function FeatureSections() {
  return (
    <section id="features" className="scroll-mt-24 bg-[#F7F3EE] pb-10 pt-20 sm:pt-24">
      <div className="container-editorial">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[12px] font-medium uppercase tracking-label text-accent">
            Capabilities
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.25rem,4.2vw,3.25rem)] font-light leading-[1.05] tracking-[-0.02em] text-text-primary">
            A calm place for the repos you already care about.
          </h2>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body, tone }, index) => (
            <CapabilityCard
              key={title}
              icon={Icon}
              title={title}
              body={body}
              tone={tone}
              index={index}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
