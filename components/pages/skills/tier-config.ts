"use client";

import { useEffect, useState } from "react";

export type FilterTier =
  | "most-used"
  | "secondary"
  | "exploring"
  | "beginner"
  | "native"
  | "fluent"
  | "elementary"
  | null;

export const TIER_ORDER: Exclude<FilterTier, null>[] = [
  "most-used",
  "secondary",
  "exploring",
  "beginner",
  "native",
  "fluent",
  "elementary",
];

export const TIER_LEVELS: Record<Exclude<FilterTier, null>, string[]> = {
  "most-used": ["Primary"],
  secondary: ["Intermediate", "Low-Intermediate"],
  exploring: ["Learning"],
  beginner: ["Beginner"],
  native: ["Native / Fluent"],
  fluent: ["Fluent"],
  elementary: ["Elementary (Learning)"],
};

export const TIER_META: Record<
  Exclude<FilterTier, null>,
  {
    label: string;
    labelJp: string;
    heading: string;
    headingJp: string;
    colors: string[];
    lightColors: string[];
    baseColor: string;
    lightColor: string;
    bandHalf: number;
  }
> = {
  "most-used": {
    label: "most used",
    labelJp: "主力",
    heading: "Most Used Skills",
    headingJp: "主力スキル",
    colors: ["#faf5ff", "#f3e8ff", "#e9d5ff", "#f5d0fe", "#f3e8ff"],
    lightColors: ["#c084fc", "#a855f7", "#7e22ce", "#c026d3", "#a855f7"],
    baseColor: "#d8b4fe",
    lightColor: "#7e22ce",
    bandHalf: 42,
  },
  secondary: {
    label: "secondary",
    labelJp: "実務経験あり",
    heading: "Secondary Skills",
    headingJp: "実務経験スキル",
    colors: ["#eff6ff", "#dbeafe", "#bfdbfe", "#dbeafe", "#eff6ff"],
    lightColors: ["#60a5fa", "#3b82f6", "#1d4ed8", "#3b82f6", "#60a5fa"],
    baseColor: "#93c5fd",
    lightColor: "#1d4ed8",
    bandHalf: 32,
  },
  exploring: {
    label: "exploring",
    labelJp: "探索中",
    heading: "Exploring Skills",
    headingJp: "学習・探索中スキル",
    colors: ["#f0fdfa", "#ccfbf1", "#99f6e4", "#ccfbf1", "#f0fdfa"],
    lightColors: ["#2dd4bf", "#14b8a6", "#0f766e", "#14b8a6", "#2dd4bf"],
    baseColor: "#99f6e4",
    lightColor: "#0f766e",
    bandHalf: 30,
  },
  beginner: {
    label: "beginner",
    labelJp: "初級",
    heading: "Beginner Skills",
    headingJp: "初級スキル",
    colors: ["#f8fafc", "#e2e8f0", "#cbd5e1", "#e2e8f0", "#f8fafc"],
    lightColors: ["#94a3b8", "#64748b", "#475569", "#64748b", "#94a3b8"],
    baseColor: "#cbd5e1",
    lightColor: "#475569",
    bandHalf: 28,
  },
  native: {
    label: "native",
    labelJp: "ネイティブ",
    heading: "Native Languages",
    headingJp: "ネイティブ言語",
    colors: ["#faf5ff", "#f3e8ff", "#e9d5ff", "#f5d0fe", "#f3e8ff"],
    lightColors: ["#c084fc", "#a855f7", "#7e22ce", "#c026d3", "#a855f7"],
    baseColor: "#d8b4fe",
    lightColor: "#7e22ce",
    bandHalf: 40,
  },
  fluent: {
    label: "fluent",
    labelJp: "流暢",
    heading: "Fluent Languages",
    headingJp: "流暢な言語",
    colors: ["#eff6ff", "#dbeafe", "#bfdbfe", "#dbeafe", "#eff6ff"],
    lightColors: ["#60a5fa", "#3b82f6", "#1d4ed8", "#3b82f6", "#60a5fa"],
    baseColor: "#93c5fd",
    lightColor: "#1d4ed8",
    bandHalf: 32,
  },
  elementary: {
    label: "elementary",
    labelJp: "初級（学習中）",
    heading: "Elementary Languages",
    headingJp: "学習中の言語",
    colors: ["#f0fdfa", "#ccfbf1", "#99f6e4", "#ccfbf1", "#f0fdfa"],
    lightColors: ["#2dd4bf", "#14b8a6", "#0f766e", "#14b8a6", "#2dd4bf"],
    baseColor: "#99f6e4",
    lightColor: "#0f766e",
    bandHalf: 30,
  },
};

export function levelToTier(level?: string): FilterTier {
  if (!level) return null;
  for (const [tier, levels] of Object.entries(TIER_LEVELS) as [
    Exclude<FilterTier, null>,
    string[],
  ][]) {
    if (levels.includes(level)) return tier;
  }
  return null;
}

export function useIsDarkMode() {
  const [isDark, setIsDark] = useState(true);
  useEffect(() => {
    const update = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    update();
    const obs = new MutationObserver(update);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => obs.disconnect();
  }, []);
  return isDark;
}
