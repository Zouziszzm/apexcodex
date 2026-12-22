"use client";

import React, { useRef } from "react";
import { useLocale } from "@/app/contexts/LocaleContext";
import { doodleEn, doodleJp } from "@/app/font";
import { cn } from "@/lib/utils";
import {
  EXPERIENCE_HINTS,
  PROJECTS_HINTS,
  getSessionExpIdx,
  getSessionProjectsIdx,
  subscribeNoop,
} from "@/data/doodle-hints";
import { useDoodleBlurIn } from "./use-doodle-blur-in";

export function ExperienceHintDoodle({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useDoodleBlurIn(ref, { delay: 3.05, onScroll: true });

  const { locale } = useLocale();
  const isJp = locale === "jp";
  const idx = React.useSyncExternalStore(subscribeNoop, getSessionExpIdx, () => 0);
  const hint = EXPERIENCE_HINTS[locale]?.[idx] ?? EXPERIENCE_HINTS[locale][0];

  return (
    <span
      ref={ref}
      data-doodle
      data-locale-blur
      style={{ opacity: 0, filter: "blur(12px)" }}
      className={cn("pointer-events-none hidden lg:inline-flex items-center gap-1.5 whitespace-nowrap select-none text-(--subtext)/70 ml-2", className)}
      aria-hidden="true"
    >
      <svg width="28" height="14" viewBox="0 0 32 16" fill="none" className="w-[22px] h-auto shrink-0 text-(--subtext)/65">
        <path d="M30 9 C20 12 11 10 3 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M9 4 C6.5 5.2 4.5 6.2 3 7 C5 8.8 7.2 10.5 9.5 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span
        className={cn(
          "leading-none -rotate-[1.5deg] text-(--subtext)/80",
          isJp
            ? `${doodleJp.className} doodle-jp-text text-[9.5px] xl:text-[10.5px]`
            : `${doodleEn.className} doodle-en-text text-[16px] xl:text-[18px]`,
        )}
      >
        {hint}
      </span>
    </span>
  );
}

export function ProjectsHintDoodle({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useDoodleBlurIn(ref, { delay: 3.65, onScroll: true });

  const { locale } = useLocale();
  const isJp = locale === "jp";
  const idx = React.useSyncExternalStore(subscribeNoop, getSessionProjectsIdx, () => 0);
  const hint = PROJECTS_HINTS[locale]?.[idx] ?? PROJECTS_HINTS[locale][0];

  return (
    <span
      ref={ref}
      data-doodle
      data-locale-blur
      style={{ opacity: 0, filter: "blur(12px)" }}
      className={cn("pointer-events-none hidden xl:inline-flex absolute left-[calc(100%+14px)] top-0 items-center gap-1.5 whitespace-nowrap select-none text-(--subtext)/75", className)}
      aria-hidden="true"
    >
      <svg width="28" height="18" viewBox="0 0 32 20" fill="none" className="w-[22px] h-auto shrink-0 translate-y-1 text-(--subtext)/65">
        <path d="M30 5 C20 3 11 8 3 15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M10 15 C7 15.2 4.8 15.2 3 15 C4.2 12.8 5.8 10.2 7.5 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span
        className={cn(
          "leading-none rotate-[1.6deg] text-(--subtext)/80 -translate-y-0.5",
          isJp
            ? `${doodleJp.className} doodle-jp-text text-[9.5px] xl:text-[10.5px]`
            : `${doodleEn.className} doodle-en-text text-[16px] xl:text-[18px]`,
        )}
      >
        {hint}
      </span>
    </span>
  );
}

const SKILLS_HINTS_EN = [
  "check out tools of trade",
  "47 tabs open, 3 machines running",
  "the stack that ships",
  "my over-engineered toolbox",
];
const SKILLS_HINTS_JP = [
  "使っている道具を見る",
  "47個のタブと3台のマシン",
  "愛用している技術スタック",
  "こだわり抜いた開発ツール",
];
let cachedSkillsIdx: number | null = null;
function getSessionSkillsIdx(): number {
  if (cachedSkillsIdx === null) {
    cachedSkillsIdx = Math.floor(Math.random() * SKILLS_HINTS_EN.length);
  }
  return cachedSkillsIdx;
}

export function SkillsHintDoodle({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useDoodleBlurIn(ref, { delay: 3.25, onScroll: true });

  const { locale } = useLocale();
  const isJp = locale === "jp";
  const idx = React.useSyncExternalStore(subscribeNoop, getSessionSkillsIdx, () => 0);
  const hint = isJp ? SKILLS_HINTS_JP[idx] : SKILLS_HINTS_EN[idx];

  return (
    <span
      ref={ref}
      data-doodle
      data-locale-blur
      style={{ opacity: 0, filter: "blur(12px)" }}
      className={cn("pointer-events-none hidden xl:inline-flex absolute right-[calc(100%+14px)] top-0 items-center gap-1.5 whitespace-nowrap select-none text-(--subtext)/75", className)}
      aria-hidden="true"
    >
      <span
        className={cn(
          "leading-none -rotate-[1.6deg] text-(--subtext)/80 -translate-y-0.5",
          isJp
            ? `${doodleJp.className} doodle-jp-text text-[9.5px] xl:text-[10.5px]`
            : `${doodleEn.className} doodle-en-text text-[16px] xl:text-[18px]`,
        )}
      >
        {hint}
      </span>
      <svg width="28" height="18" viewBox="0 0 32 20" fill="none" className="w-[22px] h-auto shrink-0 translate-y-1 text-(--subtext)/65">
        <path d="M2 5 C12 3 21 8 29 15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M22 15 C25 15.2 27.2 15.2 29 15 C27.8 12.8 26.2 10.2 24.5 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
