"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { GitHubUsernameForm } from "@/components/github-username-form";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate min-h-[900px] overflow-hidden">
      <div
        className="absolute inset-0 -z-20"
        style={{
          background:
            "linear-gradient(180deg, #A6B2F4 0%, #F6E6DD 48%, #FFFDF8 100%)",
        }}
      />

      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute inset-0 origin-center"
          animate={
            reduceMotion
              ? undefined
              : { y: [0, -10, 0], scale: [1, 1.02, 1] }
          }
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/images/gitbula-dawn-nebula.webp"
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFF9F3]/58 via-[#FFF9F3]/16 to-transparent lg:max-w-[53%]" />
        <div className="absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-[#FFFDF8] via-[#FFFDF8]/70 to-transparent" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-b from-transparent via-[#FFFDF8]/80 to-[#FFFDF8]" />

      <div className="container-editorial grid min-h-[900px] grid-cols-1 items-center gap-10 pb-24 pt-28 lg:grid-cols-[45%_55%] lg:gap-8">
            <div className="relative z-10 max-w-[600px] text-[#15223D]">
          <p className="text-[12px] font-medium uppercase tracking-label text-[#6E63F8]">
            The nebula of your GitHub stars
          </p>

          <h1 className="mt-5 font-display text-[clamp(3.5rem,7vw,5.125rem)] font-light leading-[0.95] tracking-[-0.035em] text-[#15223D]">
            Your haven for
            <br />
            GitHub{" "}
            <em className="font-normal italic text-[#6E63F8]">stars</em>
          </h1>

          <p className="mt-7 max-w-[31rem] text-[18px] leading-[1.55] text-[#4F5B73] sm:text-[21px]">
            Turn your starred repositories into a personal nebula, searchable,
            filterable, and shareable forever.
          </p>

          <div className="mt-10">
            <GitHubUsernameForm />
          </div>
            </div>

        <div
          className="pointer-events-none relative hidden h-full min-h-[420px] lg:block"
          aria-hidden
        />
      </div>
    </section>
  );
}
