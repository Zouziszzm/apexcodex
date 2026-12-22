"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronLeft, Cpu, HardDrive } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useLocale } from "@/app/contexts/LocaleContext";
import { UI_COPY } from "@/data/i18n";
import { HeaderControls } from "@/components/home/header-controls";
import { DiaTextReveal } from "@/components/ui/dia-text-rv";
import { TransitionLink } from "@/components/ui/transition-link";
import { setAccordionOpen } from "@/lib/animate-accordion";
import {
  SHIMMER_COLORS,
  SHIMMER_SWEEP_END,
  SHIMMER_SWEEP_START,
  buildShimmerGradient,
} from "@/lib/shimmer-text";
import { SKILL_CATEGORIES } from "@/data/skills";

const PRIMARY_PURPLE_COLORS = [
  "#f3e8ff",
  "#e9d5ff",
  "#d8b4fe",
  "#f0abfc",
  "#e9d5ff",
];

const MODERATE_BLUE_COLORS = [
  "#dbeafe",
  "#bfdbfe",
  "#93c5fd",
  "#bfdbfe",
  "#dbeafe",
];

const LEARNING_SHIMMER_COLORS = [
  "#e6fffb",
  "#ccfbf1",
  "#99f6e4",
  "#ccfbf1",
  "#e6fffb",
];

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

function MinimalSpark({ className = "w-2.5 h-2.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 0C8.5 5.2 10.8 7.5 16 8C10.8 8.5 8.5 10.8 8 16C7.5 10.8 5.2 8.5 0 8C5.2 7.5 7.5 5.2 8 0Z" />
    </svg>
  );
}

function HardwareEggIcon({ name }: { name: string }) {
  if (name.startsWith("MacBook")) {
    return <AppleLogo className="w-3.5 h-3.5 text-(--body)" />;
  }
  if (name.startsWith("PC:")) {
    return <Cpu size={14} className="text-(--accent)" />;
  }
  if (name.startsWith("NAS:")) {
    return <HardDrive size={14} className="text-emerald-500" />;
  }
  return null;
}

function isHardwareEgg(name: string) {
  return (
    name.startsWith("MacBook") ||
    name.startsWith("PC:") ||
    name.startsWith("NAS:")
  );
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

function getShimmerConfig(level?: string) {
  if (level === "Primary" || level === "Native / Fluent" || level === "Fluent") {
    return {
      colors: PRIMARY_PURPLE_COLORS,
      baseColor: "#c084fc",
      duration: 2.2,
      repeatDelay: 0.6,
      bandHalf: 42,
    };
  }
  if (level === "Intermediate" || level === "Low-Intermediate") {
    return {
      colors: MODERATE_BLUE_COLORS,
      baseColor: "#60a5fa",
      duration: 2.2,
      repeatDelay: 0.6,
      bandHalf: 32,
    };
  }
  if (level === "Learning") {
    return {
      colors: LEARNING_SHIMMER_COLORS,
      baseColor: "#5eead4",
      duration: 2.2,
      repeatDelay: 0.6,
      bandHalf: 30,
    };
  }
  return null;
}

function LoopedShimmerText({
  text,
  level,
  className = "",
}: {
  text: string;
  level?: string;
  className?: string;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const config = getShimmerConfig(level);

  useEffect(() => {
    const el = spanRef.current;
    const cfg = getShimmerConfig(level);
    if (!el || !cfg) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    const startPos = -cfg.bandHalf;
    const endPos = 100 + cfg.bandHalf;
    const state = { pos: startPos };
    el.style.backgroundImage = buildWideShimmerGradient(
      state.pos,
      cfg.colors,
      cfg.baseColor,
      cfg.bandHalf,
    );

    const tween = gsap.to(state, {
      pos: endPos,
      duration: cfg.duration,
      repeat: -1,
      repeatDelay: cfg.repeatDelay,
      ease: "power1.inOut",
      onUpdate: () => {
        el.style.backgroundImage = buildWideShimmerGradient(
          state.pos,
          cfg.colors,
          cfg.baseColor,
          cfg.bandHalf,
        );
      },
    });

    return () => {
      tween.kill();
    };
  }, [level]);

  if (!config) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span
      ref={spanRef}
      className={`inline-block bg-clip-text text-transparent opacity-75 ${className}`}
      style={{
        backgroundImage: `linear-gradient(90deg, ${config.baseColor}, ${config.baseColor})`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      {text}
    </span>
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

  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const totalSkills = SKILL_CATEGORIES.reduce(
    (sum, cat) => sum + cat.items.length,
    0,
  );
  const countText = `${String(SKILL_CATEGORIES.length).padStart(2, "0")} / ${String(totalSkills).padStart(2, "0")}`;
  const subtitleText = isJp
    ? "ADHD気質のテック好きによる技術インベントリ：船が沈まない程度には整理済み。"
    : "An ADHD-powered tech junkie's inventory: organized just enough to not sink the ship.";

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

  const toggle = (id: string) => {
    const nextOpen = !(openIds[id] ?? false);
    setOpenIds((prev) => ({ ...prev, [id]: nextOpen }));
    const el = contentRefs.current[id];
    if (el) {
      setAccordionOpen(el, nextOpen);
      if (nextOpen) {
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
            <LoopedShimmerText
              text={isJp ? "主力" : "most used"}
              level="Primary"
              className="text-[11px] font-light"
            />
            <LoopedShimmerText
              text={isJp ? "実務経験あり" : "secondary"}
              level="Intermediate"
              className="text-[11px] font-light"
            />
            <LoopedShimmerText
              text={isJp ? "探索中" : "exploring"}
              level="Learning"
              className="text-[11px] font-light"
            />
          </div>

          <div data-locale-blur className="flex flex-col gap-2">
            {SKILL_CATEGORIES.map((category, catIdx) => {
              const isOpen = openIds[category.id] ?? false;
              const catDelay = 0.25 + catIdx * 0.06;
              return (
                <div
                  key={category.id}
                  className="skill-row flex flex-col gap-1 w-full pb-3 border-b border-(--border)"
                >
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
                    className="overflow-hidden"
                    style={{ height: 0, opacity: 0 }}
                  >
                    <ul className="mt-2 pl-3 flex flex-col gap-2">
                      {category.items.map((item, itemIdx) => {
                        const hasLevelShimmer =
                          item.level === "Primary" ||
                          item.level === "Native / Fluent" ||
                          item.level === "Fluent" ||
                          item.level === "Intermediate" ||
                          item.level === "Low-Intermediate" ||
                          item.level === "Learning";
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
                            className="skill-item flex items-center gap-3 font-body-sm font-light text-(--subtext)"
                          >
                            {hasEgg ? (
                              <button
                                type="button"
                                onClick={() => triggerEgg(item.name)}
                                className="text-left text-(--body)/90 hover:text-(--accent) transition-colors inline-flex items-center gap-2 shrink-0"
                              >
                                <span>{item.name}</span>
                                <span
                                  ref={(el) => {
                                    eggRefs.current[item.name] = el;
                                  }}
                                  className="inline-flex items-center opacity-0"
                                >
                                  <HardwareEggIcon name={item.name} />
                                </span>
                              </button>
                            ) : hasLevelShimmer ? (
                              <LoopedShimmerText
                                text={item.name}
                                level={item.level}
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
        </section>
      </div>
    </main>
  );
}
