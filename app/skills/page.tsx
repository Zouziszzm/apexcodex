"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { ChevronDown, ChevronLeft } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useLocale } from "@/app/contexts/LocaleContext";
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
  pickSessionCategoryDoodles,
} from "@/data/skills-category-doodles";
import { buildSessionDoodles } from "@/data/skills-doodles";
import {
  TIER_META,
  TIER_ORDER,
  levelToTier,
  type FilterTier,
} from "@/components/pages/skills/tier-config";
import { HoverShimmerText } from "@/components/pages/skills/hover-shimmer-text";
import {
  CategoryDoodle,
  HardwareEggIcon,
  isHardwareEgg,
} from "@/components/pages/skills/skill-doodle";
import { SkillsFilterView } from "@/components/pages/skills/skills-filter-view";

const noopSub = () => () => {};
let cachedSubtitleIdx: number | null = null;
const getSubtitleIdx = () =>
  (cachedSubtitleIdx ??= Math.floor(Math.random() * SKILLS_SUBTITLES_EN.length));
let cachedCatIdx: Record<string, number> | null = null;
const getCatIdx = () => (cachedCatIdx ??= pickSessionCategoryDoodles());
let cachedDoodles: Record<string, { text: string; side: "left" | "right" }> | null = null;
const getDoodles = () => (cachedDoodles ??= buildSessionDoodles(SKILL_CATEGORIES));
const EMPTY_CAT: Record<string, number> = {};
const EMPTY_DOODLES: Record<string, { text: string; side: "left" | "right" }> = {};

export default function SkillsPage() {
  const { locale } = useLocale();
  const copy = UI_COPY[locale];
  const isJp = locale === "jp";
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const itemPulseRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const eggRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const [revealedDoodles, setRevealedDoodles] = useState<Record<string, boolean>>({});
  const [catDoodleHidden, setCatDoodleHidden] = useState<Record<string, boolean>>({});
  const [activeFilter, setActiveFilter] = useState<FilterTier>(null);
  const [filterOpen, setFilterOpen] = useState(true);

  const subtitleIdx = useSyncExternalStore(noopSub, getSubtitleIdx, () => 0);
  const catDoodleIdx = useSyncExternalStore(noopSub, getCatIdx, () => EMPTY_CAT);
  const sessionDoodles = useSyncExternalStore(noopSub, getDoodles, () => EMPTY_DOODLES);

  const totalSkills = SKILL_CATEGORIES.reduce((s, c) => s + c.items.length, 0);
  const countText = `${String(SKILL_CATEGORIES.length).padStart(2, "0")} / ${String(totalSkills).padStart(2, "0")}`;
  const subtitleText = isJp ? SKILLS_SUBTITLES_JP[subtitleIdx] : SKILLS_SUBTITLES_EN[subtitleIdx];

  useGSAP(
    () => {
      gsap.fromTo(containerRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", delay: 0.0 });
      gsap.fromTo(".skill-filter-bar", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", delay: 1.3 });
      gsap.fromTo(".skill-row", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.65, stagger: 0.08, ease: "power3.out", delay: 1.45 });
    },
    { scope: containerRef },
  );

  const onItemHover = (key: string) => {
    const pulse = itemPulseRefs.current[key];
    if (!pulse) return;
    gsap.fromTo(pulse, { x: "-100%", opacity: 0 }, { x: "100%", opacity: 1, duration: 1.2, repeat: -1, repeatDelay: 0.2, ease: "power2.inOut" });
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
      setOpenIds((p) => ({ ...p, [id]: true }));
      setCatDoodleHidden((p) => ({ ...p, [id]: true }));
      if (el) {
        setAccordionOpen(el, true, {
          onComplete: () => setRevealedDoodles((p) => ({ ...p, [id]: true })),
        });
        gsap.fromTo(el.querySelectorAll(".skill-item"), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.03, ease: "power2.out", delay: 0.08 });
      }
    } else {
      setRevealedDoodles((p) => ({ ...p, [id]: false }));
      if (el) {
        window.setTimeout(() => {
          setOpenIds((p) => ({ ...p, [id]: false }));
          setAccordionOpen(el, false, {
            onComplete: () => setCatDoodleHidden((p) => ({ ...p, [id]: false })),
          });
        }, 480);
      }
    }
  };

  const triggerEgg = (name: string) => {
    const el = eggRefs.current[name];
    if (!el) return;
    gsap.killTweensOf(el);
    gsap.timeline()
      .fromTo(el, { opacity: 0, scale: 0.6, y: 2 }, { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "back.out(1.7)" })
      .to(el, { opacity: 0, scale: 0.85, duration: 0.6, delay: 1.4, ease: "power2.in" });
  };

  const filteredGroups = activeFilter
    ? SKILL_CATEGORIES.map((c) => ({ ...c, items: c.items.filter((i) => levelToTier(i.level) === activeFilter) })).filter((c) => c.items.length > 0)
    : [];
  const filteredTotal = filteredGroups.reduce((s, c) => s + c.items.length, 0);

  return (
    <main ref={containerRef} className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-6 pt-24 pb-24 text-(--body)">
      <nav data-locale-blur className="absolute top-10 left-6 lg:left-12" aria-label="Breadcrumb">
        <div className="group flex items-center gap-2 text-[var(--font-body-sm)] transition-all duration-500">
          <TransitionLink href="/" aria-label="Back to Home" className="flex items-center gap-3">
            <ChevronLeft size={14} className="shrink-0 opacity-40 transition-all group-hover:-translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
            <span className="font-medium text-caption opacity-100">{copy.breadcrumbHome}</span>
          </TransitionLink>
          <span className="opacity-20" aria-hidden="true">/</span>
          <span className="font-light text-caption text-(--subtext) opacity-50">{isJp ? "スキル" : "Skills"}</span>
        </div>
      </nav>

      <div className="absolute top-8 right-6 lg:right-12"><HeaderControls /></div>

      <div className="mx-auto flex w-full min-w-0 max-w-3xl flex-col gap-6 pt-8">
        <header data-locale-blur className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between border-b border-(--border) pb-2">
            <h1 className="font-medium text-[var(--font-body-sm)]">
              <DiaTextReveal text={isJp ? "スキル" : "Skills"} delay={0.2} duration={0.8} textColor="var(--body)" />
            </h1>
            <span className="font-body-sm font-medium text-(--subtext)">
              <DiaTextReveal text={countText} delay={0.3} duration={0.8} textColor="var(--subtext)" />
            </span>
          </div>
          <p className="font-light text-[13px] text-(--subtext) leading-relaxed pt-1">
            <DiaTextReveal text={subtitleText} delay={0.45} duration={0.8} textColor="var(--subtext)" />
          </p>
        </header>

        <section className="w-full flex flex-col gap-2">
          <div data-locale-blur className="skill-filter-bar flex flex-wrap items-center gap-5 pb-3 text-[11px] font-light">
            {TIER_ORDER.map((tier) => {
              const isActive = activeFilter === tier;
              return (
                <button key={tier} type="button" onClick={() => { setActiveFilter(isActive ? null : tier); setFilterOpen(true); }} className={`transition-opacity cursor-pointer ${activeFilter && !isActive ? "opacity-40" : "opacity-100"}`}>
                  <HoverShimmerText text={isJp ? TIER_META[tier].labelJp : TIER_META[tier].label} tier={tier} className={`text-[11px] font-light ${isActive ? "underline underline-offset-4" : ""}`} />
                </button>
              );
            })}
          </div>

          {activeFilter ? (
            <SkillsFilterView activeFilter={activeFilter} filterOpen={filterOpen} setFilterOpen={setFilterOpen} filteredGroups={filteredGroups} filteredTotal={filteredTotal} isJp={isJp} itemPulseRefs={itemPulseRefs} onItemHover={onItemHover} onItemLeave={onItemLeave} />
          ) : (
            <div data-locale-blur className="flex flex-col gap-2">
              {SKILL_CATEGORIES.map((category, catIdx) => {
                const isOpen = openIds[category.id] ?? false;
                const catDelay = 1.45 + catIdx * 0.08;
                const catPool = CATEGORY_DOODLE_POOL[category.id];
                return (
                  <div key={category.id} className="skill-row relative flex flex-col gap-1 w-full pb-3 border-b border-(--border)">
                    {catDoodleIdx[category.id] !== undefined && catPool && (
                      <CategoryDoodle side={catPool.side} text={(isJp ? catPool.jp : catPool.en)[catDoodleIdx[category.id]]} isJp={isJp} hidden={catDoodleHidden[category.id] ?? false} />
                    )}
                    <button type="button" onClick={() => toggle(category.id)} aria-expanded={isOpen} className="group/toggle-btn flex w-full items-baseline justify-between gap-4 py-1 text-left">
                      <span className="inline-flex items-center gap-1.5">
                        <span className={`font-body-sm font-medium transition-colors group-hover/toggle-btn:text-(--accent) ${isOpen ? "text-(--body)" : "text-(--subtext)"}`}>
                          <DiaTextReveal text={isJp ? category.titleJp : category.title} delay={catDelay} duration={1.0} textColor={isOpen ? "var(--body)" : "var(--subtext)"} />
                        </span>
                        <ChevronDown size={14} className={`shrink-0 text-(--subtext) transition-transform duration-300 ${isOpen ? "rotate-0" : "-rotate-90"}`} aria-hidden="true" />
                      </span>
                      <span className="font-body-sm font-medium text-(--subtext) shrink-0">
                        <DiaTextReveal text={String(category.items.length).padStart(2, "0")} delay={catDelay + 0.08} duration={0.9} textColor="var(--subtext)" />
                      </span>
                    </button>

                    <div ref={(el) => { contentRefs.current[category.id] = el; }} data-locale-blur className={isOpen || revealedDoodles[category.id] ? "overflow-visible" : "overflow-hidden"} style={{ height: 0, opacity: 0 }}>
                      <ul className="mt-2 pl-3 flex flex-col gap-2">
                        {category.items.map((item, itemIdx) => {
                          const tier = levelToTier(item.level);
                          const dKey = `${category.id}:${item.name}`;
                          const doodle = sessionDoodles[dKey];
                          return (
                            <li key={item.name} onMouseEnter={() => onItemHover(dKey)} onMouseLeave={() => onItemLeave(dKey)} className="skill-item relative flex items-center gap-3 font-body-sm font-light text-(--subtext)">
                              {doodle && <CategoryDoodle side={doodle.side} text={doodle.text} isJp={false} hidden={!(revealedDoodles[category.id] ?? false)} isSubItem />}
                              {isHardwareEgg(item.name) ? (
                                <button type="button" onClick={() => triggerEgg(item.name)} className="text-left text-(--body)/90 hover:text-(--accent) transition-colors inline-flex items-center gap-2 shrink-0 text-xs">
                                  <span>{item.name}</span>
                                  <span ref={(el) => { eggRefs.current[item.name] = el; }} className="inline-flex items-center opacity-0"><HardwareEggIcon name={item.name} /></span>
                                </button>
                              ) : tier ? (
                                <HoverShimmerText text={item.name} tier={tier} className="text-xs font-light shrink-0" />
                              ) : (
                                <DiaTextReveal text={item.name} delay={catDelay + 0.1 + itemIdx * 0.03} duration={0.9} textColor="var(--body)" className="text-xs shrink-0" />
                              )}
                              {(item.level || item.levelJp) && (
                                <>
                                  <span aria-hidden="true" className="relative h-px flex-1 overflow-hidden bg-(--border)/60">
                                    <div ref={(el) => { itemPulseRefs.current[dKey] = el; }} className="absolute inset-0 bg-gradient-to-r from-transparent via-(--accent) to-transparent" style={{ transform: "translateX(-100%)", opacity: 0 }} />
                                  </span>
                                  <span className="font-light text-xs text-(--subtext)/35 shrink-0">{isJp ? item.levelJp || item.level : item.level}</span>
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
