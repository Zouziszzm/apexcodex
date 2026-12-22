"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronDown, ChevronLeft, Server } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useLocale } from "@/app/contexts/LocaleContext";
import { doodleEn, doodleJp } from "@/app/font";
import { UI_COPY } from "@/data/i18n";
import { HeaderControls } from "@/components/home/header-controls";
import { DiaTextReveal } from "@/components/ui/dia-text-rv";
import { TransitionLink } from "@/components/ui/transition-link";
import { setAccordionOpen } from "@/lib/animate-accordion";
import { SKILL_CATEGORIES } from "@/data/skills";
import {
  CATEGORY_DOODLE_POOL,
  SKILLS_SUBTITLES_EN,
  SKILLS_SUBTITLES_JP,
  buildSessionDoodles,
  pickSessionCategoryDoodles,
} from "@/data/skills-doodles";

const noopSub = () => () => {};
let cachedSubtitleIdx: number | null = null;
function getSubtitleIdx(): number {
  if (cachedSubtitleIdx === null) {
    cachedSubtitleIdx = Math.floor(Math.random() * SKILLS_SUBTITLES_EN.length);
  }
  return cachedSubtitleIdx;
}
let cachedCatDoodleIdx: Record<string, number> | null = null;
function getCategoryDoodleIdx(): Record<string, number> {
  if (cachedCatDoodleIdx === null) {
    cachedCatDoodleIdx = pickSessionCategoryDoodles();
  }
  return cachedCatDoodleIdx;
}
const EMPTY_CAT_IDX: Record<string, number> = {};
let cachedDoodles: Record<
  string,
  { text: string; side: "left" | "right" }
> | null = null;
function getSessionDoodles() {
  if (cachedDoodles === null) {
    cachedDoodles = buildSessionDoodles(SKILL_CATEGORIES);
  }
  return cachedDoodles;
}
const EMPTY_DOODLES: Record<string, { text: string; side: "left" | "right" }> =
  {};

type FilterTier =
  | "most-used"
  | "secondary"
  | "exploring"
  | "beginner"
  | "native"
  | "fluent"
  | "elementary"
  | null;

const TIER_LEVELS: Record<Exclude<FilterTier, null>, string[]> = {
  "most-used": ["Primary"],
  secondary: ["Intermediate", "Low-Intermediate"],
  exploring: ["Learning"],
  beginner: ["Beginner"],
  native: ["Native / Fluent"],
  fluent: ["Fluent"],
  elementary: ["Elementary (Learning)"],
};

const TIER_META: Record<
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

function useIsDarkMode() {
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

function levelToTier(level?: string): FilterTier {
  if (!level) return null;
  for (const [tier, levels] of Object.entries(TIER_LEVELS) as [
    Exclude<FilterTier, null>,
    string[],
  ][]) {
    if (levels.includes(level)) return tier;
  }
  return null;
}

function buildWideShimmerGradient(
  pos: number,
  colors: string[],
  textColor: string,
  bandHalf: number,
) {
  const bandStart = pos - bandHalf;
  const bandEnd = pos + bandHalf;
  if (bandStart >= 100 || bandEnd <= 0) {
    return `linear-gradient(90deg, ${textColor}, ${textColor})`;
  }
  const n = colors.length;
  const parts: string[] = [];
  if (bandStart > 0) {
    parts.push(`${textColor} 0%`, `${textColor} ${bandStart.toFixed(2)}%`);
  }
  colors.forEach((c, i) => {
    const pct = n === 1 ? pos : bandStart + (i / (n - 1)) * bandHalf * 2;
    parts.push(`${c} ${pct.toFixed(2)}%`);
  });
  if (bandEnd < 100) {
    parts.push(`${textColor} ${bandEnd.toFixed(2)}%`, `${textColor} 100%`);
  }
  return `linear-gradient(90deg, ${parts.join(", ")})`;
}

function HoverShimmerText({
  text,
  tier,
  className = "",
}: {
  text: string;
  tier: FilterTier;
  className?: string;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const isDark = useIsDarkMode();
  const meta = tier ? TIER_META[tier] : null;

  if (!meta) {
    return <span className={className}>{text}</span>;
  }

  const activeBase = isDark ? meta.baseColor : meta.lightColor;
  const activeColors = isDark ? meta.colors : meta.lightColors;

  const handleEnter = () => {
    const el = spanRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    tweenRef.current?.kill();
    const state = { pos: -meta.bandHalf };
    tweenRef.current = gsap.to(state, {
      pos: 100 + meta.bandHalf,
      duration: 1.6,
      ease: "power1.inOut",
      onUpdate: () => {
        el.style.backgroundImage = buildWideShimmerGradient(
          state.pos,
          activeColors,
          activeBase,
          meta.bandHalf,
        );
      },
    });
  };

  const handleLeave = () => {
    const el = spanRef.current;
    tweenRef.current?.kill();
    if (el) {
      el.style.backgroundImage = `linear-gradient(90deg, ${activeBase}, ${activeBase})`;
    }
  };

  return (
    <span
      ref={spanRef}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`inline-block bg-clip-text text-transparent transition-[color,background-color,opacity] duration-500 ease-in-out ${
        isDark ? "opacity-75" : "opacity-95"
      } ${className}`}
      style={{
        backgroundImage: `linear-gradient(90deg, ${activeBase}, ${activeBase})`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      {text}
    </span>
  );
}

const CATEGORY_DOODLES: Record<
  string,
  { side: "left" | "right"; en: string; jp: string }
> = {
  frontend: {
    side: "right",
    en: "where pixels get obsessive",
    jp: "ピクセルへのこだわり",
  },
  "gamedev-ai": {
    side: "left",
    en: "where it all started",
    jp: "すべての始まり",
  },
  hardware: {
    side: "right",
    en: "click the machines",
    jp: "マシンをクリック",
  },
};

const ITEM_DOODLES: Record<
  string,
  { side: "left" | "right"; en: string; jp: string }
> = {
  "GSAP & Anime.js": {
    side: "right",
    en: "butter at 60fps",
    jp: "60fpsの心地よさ",
  },
  Rust: {
    side: "left",
    en: "fighting the borrow checker",
    jp: "借用チェッカーと格闘中",
  },
  "Ubuntu, Arch, Omakub, Mint, Pop!_OS, Red Hat": {
    side: "right",
    en: "yes, i distro-hop",
    jp: "ディストロ巡りが趣味",
  },
  "Japanese (日本語)": {
    side: "left",
    en: "ganbatte!",
    jp: "頑張って勉強中",
  },
  "Blacksmithing & Jewelry Faceting": {
    side: "right",
    en: "mostly youtube rabbit holes",
    jp: "YouTubeで沼ってます",
  },
};

function CategoryDoodle({
  side,
  text,
  isJp,
  hidden = false,
  isSubItem = false,
}: {
  side: "left" | "right";
  text: string;
  isJp: boolean;
  hidden?: boolean;
  isSubItem?: boolean;
}) {
  const isLeft = side === "left";
  return (
    <span
      aria-hidden="true"
      style={{
        clipPath: hidden
          ? isLeft
            ? "inset(0 0 0 100%)"
            : "inset(0 100% 0 0)"
          : "inset(0 0 0 0)",
      }}
      className={`pointer-events-none hidden xl:inline-flex items-center gap-1.5 whitespace-nowrap select-none text-(--subtext)/70 absolute ${
        isSubItem ? "top-1/2 -translate-y-1/2" : "top-2"
      } transition-[opacity,clip-path] duration-500 ease-out ${
        hidden ? "opacity-0" : "opacity-100"
      } ${
        isLeft
          ? isSubItem
            ? "right-[calc(100%+26px)]"
            : "right-[calc(100%+16px)]"
          : "left-[calc(100%+16px)]"
      }`}
    >
      {isLeft && (
        <span
          className={`leading-none -rotate-[1.5deg] ${
            isJp
              ? `${doodleJp.className} text-[10px]`
              : `${doodleEn.className} text-[16px]`
          }`}
        >
          {text}
        </span>
      )}
      <svg
        width="26"
        height="14"
        viewBox="0 0 32 16"
        fill="none"
        className={`w-[22px] h-auto shrink-0 text-(--subtext)/60 ${
          isLeft ? "scale-x-[-1]" : ""
        }`}
      >
        <path
          d="M30 8 C22 7 12 7.5 3 8"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M9 4 C6.5 6 4.5 7 3 8 C4.5 9 6.5 10 9 12"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {!isLeft && (
        <span
          className={`leading-none rotate-[1.5deg] ${
            isJp
              ? `${doodleJp.className} text-[10px]`
              : `${doodleEn.className} text-[16px]`
          }`}
        >
          {text}
        </span>
      )}
    </span>
  );
}

function AppleLogo({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.14-1.98 1.01-3.13-.98.04-2.17.65-2.87 1.48-.63.72-1.18 1.9-1.03 3.02 1.1.09 2.21-.56 2.89-1.37z" />
    </svg>
  );
}

function WindowsLogo({ className = "w-3 h-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 3.5h9v8H2zM12.5 3.5H22v8h-9.5zM2 13h9v7.5H2zM12.5 13H22v7.5h-9.5z" />
    </svg>
  );
}

function SamsungBadge({ className = "text-[9px]" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center px-1.5 py-0.5 rounded-full border border-current font-semibold tracking-wider uppercase ${className}`}
    >
      Samsung
    </span>
  );
}

function isHardwareEgg(name: string) {
  return (
    name.startsWith("MacBook") ||
    name.startsWith("Workstation") ||
    name.startsWith("NAS:") ||
    name.startsWith("Samsung")
  );
}

export default function SkillsPage() {
  const { locale } = useLocale();
  const copy = UI_COPY[locale];
  const isJp = locale === "jp";
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const itemPulseRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const eggRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const [revealedDoodleIds, setRevealedDoodleIds] = useState<
    Record<string, boolean>
  >({});
  const [catDoodleHiddenIds, setCatDoodleHiddenIds] = useState<
    Record<string, boolean>
  >({});
  const [activeFilter, setActiveFilter] = useState<FilterTier>(null);
  const [filterOpen, setFilterOpen] = useState(true);

  const totalSkills = SKILL_CATEGORIES.reduce(
    (sum, cat) => sum + cat.items.length,
    0,
  );
  const countText = `${String(SKILL_CATEGORIES.length).padStart(2, "0")} / ${String(totalSkills).padStart(2, "0")}`;
  const subtitleIdx = useSyncExternalStore(noopSub, getSubtitleIdx, () => 0);
  const catDoodleIdx = useSyncExternalStore(
    noopSub,
    getCategoryDoodleIdx,
    () => EMPTY_CAT_IDX,
  );
  const sessionDoodles = useSyncExternalStore(
    noopSub,
    getSessionDoodles,
    () => EMPTY_DOODLES,
  );
  const subtitleText = isJp
    ? SKILLS_SUBTITLES_JP[subtitleIdx]
    : SKILLS_SUBTITLES_EN[subtitleIdx];

  useGSAP(
    () => {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: 0.1 },
      );
      gsap.fromTo(
        ".skill-row",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.045,
          ease: "power3.out",
          delay: 0.25,
        },
      );
    },
    { scope: containerRef },
  );

  const onItemHover = (key: string) => {
    const pulse = itemPulseRefs.current[key];
    if (!pulse) return;
    gsap.fromTo(
      pulse,
      { x: "-100%", opacity: 0 },
      {
        x: "100%",
        opacity: 1,
        duration: 1.2,
        repeat: -1,
        repeatDelay: 0.2,
        ease: "power2.inOut",
      },
    );
  };

  const onItemLeave = (key: string) => {
    const pulse = itemPulseRefs.current[key];
    if (!pulse) return;
    gsap.killTweensOf(pulse);
    gsap.set(pulse, { x: "-100%", opacity: 0 });
  };

  const toggle = (id: string) => {
    const nextOpen = !(openIds[id] ?? false);
    const el = contentRefs.current[id];
    if (nextOpen) {
      setOpenIds((prev) => ({ ...prev, [id]: true }));
      setCatDoodleHiddenIds((prev) => ({ ...prev, [id]: true }));
      if (el) {
        setAccordionOpen(el, true, {
          onComplete: () => {
            setRevealedDoodleIds((prev) => ({ ...prev, [id]: true }));
          },
        });
        const items = el.querySelectorAll(".skill-item");
        gsap.fromTo(
          items,
          { opacity: 0, y: 6 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.03,
            ease: "power2.out",
            delay: 0.08,
          },
        );
      }
    } else {
      setRevealedDoodleIds((prev) => ({ ...prev, [id]: false }));
      if (el) {
        window.setTimeout(() => {
          setOpenIds((prev) => ({ ...prev, [id]: false }));
          setAccordionOpen(el, false, {
            onComplete: () => {
              setCatDoodleHiddenIds((prev) => ({ ...prev, [id]: false }));
            },
          });
        }, 480);
      }
    }
  };

  const triggerEgg = (name: string) => {
    const el = eggRefs.current[name];
    if (!el) return;
    gsap.killTweensOf(el);
    gsap
      .timeline()
      .fromTo(
        el,
        { opacity: 0, scale: 0.6, y: 2 },
        { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "back.out(1.7)" },
      )
      .to(el, {
        opacity: 0,
        scale: 0.85,
        duration: 0.6,
        delay: 1.4,
        ease: "power2.in",
      });
  };

  const filteredGroups = activeFilter
    ? SKILL_CATEGORIES.map((cat) => ({
        ...cat,
        items: cat.items.filter((item) => levelToTier(item.level) === activeFilter),
      })).filter((cat) => cat.items.length > 0)
    : [];

  const filteredTotal = filteredGroups.reduce(
    (sum, cat) => sum + cat.items.length,
    0,
  );

  return (
    <main
      ref={containerRef}
      className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-6 pt-24 pb-24 text-(--body)"
    >
      <nav
        data-locale-blur
        className="absolute top-10 left-6 lg:left-12"
        aria-label="Breadcrumb"
      >
        <div className="group flex items-center gap-2 text-[var(--font-body-sm)] transition-all duration-500">
          <TransitionLink
            href="/"
            aria-label="Back to Home"
            className="flex items-center gap-3"
          >
            <ChevronLeft
              size={14}
              className="shrink-0 opacity-40 transition-all group-hover:-translate-x-0.5 group-hover:opacity-100"
              aria-hidden="true"
            />
            <span className="font-medium text-caption opacity-100">
              {copy.breadcrumbHome}
            </span>
          </TransitionLink>
          <span className="opacity-20" aria-hidden="true">
            /
          </span>
          <span className="font-light text-caption text-(--subtext) opacity-50">
            {isJp ? "スキル" : "Skills"}
          </span>
        </div>
      </nav>

      <div className="absolute top-8 right-6 lg:right-12">
        <HeaderControls />
      </div>

      <div className="mx-auto flex w-full min-w-0 max-w-3xl flex-col gap-6 pt-8">
        <header data-locale-blur className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between border-b border-(--border) pb-2">
            <h1 className="font-medium text-[var(--font-body-sm)]">
              <DiaTextReveal
                text={isJp ? "スキル" : "Skills"}
                delay={0.15}
                duration={1.2}
                textColor="var(--body)"
              />
            </h1>
            <span className="font-body-sm font-medium text-(--subtext)">
              <DiaTextReveal
                text={countText}
                delay={0.3}
                duration={1.2}
                textColor="var(--subtext)"
              />
            </span>
          </div>
          <p className="font-light text-[13px] text-(--subtext) leading-relaxed pt-1">
            <DiaTextReveal
              text={subtitleText}
              delay={0.3}
              duration={1.4}
              textColor="var(--subtext)"
            />
          </p>
        </header>

        <section className="w-full flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-5 pb-3 text-[11px] font-light">
            {(
              [
                "most-used",
                "secondary",
                "exploring",
                "beginner",
                "native",
                "fluent",
                "elementary",
              ] as const
            ).map((tier) => {
              const isActive = activeFilter === tier;
              const meta = TIER_META[tier];
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => {
                    setActiveFilter(isActive ? null : tier);
                    setFilterOpen(true);
                  }}
                  className={`transition-opacity cursor-pointer ${
                    activeFilter && !isActive ? "opacity-40" : "opacity-100"
                  }`}
                >
                  <HoverShimmerText
                    text={isJp ? meta.labelJp : meta.label}
                    tier={tier}
                    className={`text-[11px] font-light ${
                      isActive ? "underline underline-offset-4" : ""
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {activeFilter ? (
            <div className="flex flex-col gap-2 border-b border-(--border) pb-4">
              <button
                type="button"
                onClick={() => setFilterOpen((p) => !p)}
                aria-expanded={filterOpen}
                className="flex w-full items-baseline justify-between gap-4 py-1 text-left"
              >
                <span className="inline-flex items-center gap-2 font-body-sm font-medium text-(--body)">
                  <span>
                    {isJp
                      ? TIER_META[activeFilter].headingJp
                      : TIER_META[activeFilter].heading}
                  </span>
                  <span className="text-xs font-light text-(--subtext)">
                    {String(filteredTotal).padStart(2, "0")}
                  </span>
                  <ChevronDown
                    size={14}
                    className={`shrink-0 text-(--subtext) transition-transform duration-300 ${
                      filterOpen ? "rotate-0" : "-rotate-90"
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>

              {filterOpen && (
                <div className="mt-2 flex flex-col gap-4 pl-3">
                  {filteredGroups.map((group) => (
                    <div key={group.id} className="flex flex-col gap-1.5">
                      <span className="text-xs font-light text-(--subtext)/70">
                        {isJp ? group.titleJp : group.title}
                      </span>
                      <ul className="pl-3 flex flex-col gap-1.5">
                        {group.items.map((item) => (
                          <li
                            key={item.name}
                            onMouseEnter={() =>
                              onItemHover(`f-${group.id}-${item.name}`)
                            }
                            onMouseLeave={() =>
                              onItemLeave(`f-${group.id}-${item.name}`)
                            }
                            className="flex items-center gap-3 text-xs font-light"
                          >
                            <HoverShimmerText
                              text={item.name}
                              tier={activeFilter}
                              className="text-xs font-light shrink-0"
                            />
                            <span
                              aria-hidden="true"
                              className="relative h-px flex-1 overflow-hidden bg-(--border)/60"
                            >
                              <div
                                ref={(el) => {
                                  itemPulseRefs.current[
                                    `f-${group.id}-${item.name}`
                                  ] = el;
                                }}
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-(--accent) to-transparent"
                                style={{
                                  transform: "translateX(-100%)",
                                  opacity: 0,
                                }}
                              />
                            </span>
                            <span className="font-light text-xs text-(--subtext)/35 shrink-0">
                              {isJp
                                ? item.levelJp || item.level
                                : item.level}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div data-locale-blur className="flex flex-col gap-2">
              {SKILL_CATEGORIES.map((category, catIdx) => {
                const isOpen = openIds[category.id] ?? false;
                const catDelay = 0.25 + catIdx * 0.06;
                return (
                  <div
                    key={category.id}
                    className="skill-row relative flex flex-col gap-1 w-full pb-3 border-b border-(--border)"
                  >
                    {catDoodleIdx[category.id] !== undefined &&
                      CATEGORY_DOODLE_POOL[category.id] && (
                        <CategoryDoodle
                          side={CATEGORY_DOODLE_POOL[category.id].side}
                          text={
                            (isJp
                              ? CATEGORY_DOODLE_POOL[category.id].jp
                              : CATEGORY_DOODLE_POOL[category.id].en)[
                              catDoodleIdx[category.id]
                            ]
                          }
                          isJp={isJp}
                          hidden={catDoodleHiddenIds[category.id] ?? false}
                        />
                      )}
                    <button
                      type="button"
                      onClick={() => toggle(category.id)}
                      aria-expanded={isOpen}
                      className="group/toggle-btn flex w-full items-baseline justify-between gap-4 py-1 text-left"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className={`font-body-sm font-medium transition-colors group-hover/toggle-btn:text-(--accent) ${
                            isOpen ? "text-(--body)" : "text-(--subtext)"
                          }`}
                        >
                          <DiaTextReveal
                            text={isJp ? category.titleJp : category.title}
                            delay={catDelay}
                            duration={1.0}
                            textColor={isOpen ? "var(--body)" : "var(--subtext)"}
                          />
                        </span>
                        <ChevronDown
                          size={14}
                          className={`shrink-0 text-(--subtext) transition-transform duration-300 ${
                            isOpen ? "rotate-0" : "-rotate-90"
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="font-body-sm font-medium text-(--subtext) shrink-0">
                        <DiaTextReveal
                          text={String(category.items.length).padStart(2, "0")}
                          delay={catDelay + 0.08}
                          duration={0.9}
                          textColor="var(--subtext)"
                        />
                      </span>
                    </button>

                    <div
                      ref={(el) => {
                        contentRefs.current[category.id] = el;
                      }}
                      className={
                        isOpen || revealedDoodleIds[category.id]
                          ? "overflow-visible"
                          : "overflow-hidden"
                      }
                      style={{ height: 0, opacity: 0 }}
                    >
                      <ul className="mt-2 pl-3 flex flex-col gap-2">
                        {category.items.map((item, itemIdx) => {
                          const tier = levelToTier(item.level);
                          const hasEgg = isHardwareEgg(item.name);

                          return (
                            <li
                              key={item.name}
                              onMouseEnter={() =>
                                onItemHover(`${category.id}-${item.name}`)
                              }
                              onMouseLeave={() =>
                                onItemLeave(`${category.id}-${item.name}`)
                              }
                              className="skill-item relative flex items-center gap-3 font-body-sm font-light text-(--subtext)"
                            >
                              {sessionDoodles[`${category.id}:${item.name}`] && (
                                <CategoryDoodle
                                  side={
                                    sessionDoodles[
                                      `${category.id}:${item.name}`
                                    ].side
                                  }
                                  text={
                                    sessionDoodles[
                                      `${category.id}:${item.name}`
                                    ].text
                                  }
                                  isJp={false}
                                  hidden={!(revealedDoodleIds[category.id] ?? false)}
                                  isSubItem
                                />
                              )}
                              {hasEgg ? (
                                <button
                                  type="button"
                                  onClick={() => triggerEgg(item.name)}
                                  className="text-left text-(--body)/90 hover:text-(--accent) transition-colors inline-flex items-center gap-2 shrink-0 text-xs"
                                >
                                  <span>{item.name}</span>
                                  <span
                                    ref={(el) => {
                                      eggRefs.current[item.name] = el;
                                    }}
                                    className="inline-flex items-center opacity-0"
                                  >
                                    {item.name.startsWith("MacBook") ? (
                                      <AppleLogo className="w-3.5 h-3.5 text-(--body)" />
                                    ) : item.name.startsWith("Workstation") ? (
                                      <WindowsLogo className="w-3 h-3 text-sky-400" />
                                    ) : item.name.startsWith("NAS:") ? (
                                      <Server size={13} className="text-teal-400" />
                                    ) : (
                                      <SamsungBadge className="text-sky-300 text-[9px]" />
                                    )}
                                  </span>
                                </button>
                              ) : tier ? (
                                <HoverShimmerText
                                  text={item.name}
                                  tier={tier}
                                  className="text-xs font-light shrink-0"
                                />
                              ) : (
                                <DiaTextReveal
                                  text={item.name}
                                  delay={catDelay + 0.1 + itemIdx * 0.03}
                                  duration={0.9}
                                  textColor="var(--body)"
                                  className="text-xs shrink-0"
                                />
                              )}
                              {(item.level || item.levelJp) && (
                                <>
                                  <span
                                    aria-hidden="true"
                                    className="relative h-px flex-1 overflow-hidden bg-(--border)/60"
                                  >
                                    <div
                                      ref={(el) => {
                                        itemPulseRefs.current[
                                          `${category.id}-${item.name}`
                                        ] = el;
                                      }}
                                      className="absolute inset-0 bg-gradient-to-r from-transparent via-(--accent) to-transparent"
                                      style={{
                                        transform: "translateX(-100%)",
                                        opacity: 0,
                                      }}
                                    />
                                  </span>
                                  <span className="font-light text-xs text-(--subtext)/35 shrink-0">
                                    {isJp
                                      ? item.levelJp || item.level
                                      : item.level}
                                  </span>
                                </>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
