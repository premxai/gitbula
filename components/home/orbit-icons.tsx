"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  Database,
  Layout,
  Shield,
  Sparkles,
} from "lucide-react";

const ORBIT = [
  { icon: Sparkles, label: "AI & ML", delay: 0 },
  { icon: Layout, label: "Frontend", delay: 0.05 },
  { icon: Code2, label: "Tools", delay: 0.1 },
  { icon: Database, label: "Data", delay: 0.15 },
  { icon: Shield, label: "Security", delay: 0.2 },
] as const;

export function OrbitIcons() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="relative mx-auto mb-8 flex h-24 w-full max-w-md items-end justify-center sm:mb-10 sm:h-28"
      aria-hidden
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-soft blur-2xl sm:h-52 sm:w-52" />
      <ul className="relative flex w-full items-end justify-between px-2 sm:px-6">
        {ORBIT.map(({ icon: Icon, label, delay }, index) => {
          const arc = [-18, -8, 0, -8, -18][index] ?? 0;
          return (
            <motion.li
              key={label}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: arc }}
              transition={{ duration: 0.5, delay, ease: "easeOut" }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/80 bg-surface-1 text-text-primary shadow-float sm:h-14 sm:w-14"
              style={
                reduceMotion
                  ? undefined
                  : { animationDelay: `${index * 0.35}s` }
              }
            >
              <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
              <span className="sr-only">{label}</span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
