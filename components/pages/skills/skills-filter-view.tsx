"use client";

import { ChevronDown } from "lucide-react";
import type { SkillCategory } from "@/data/skills";
import { HoverShimmerText } from "./hover-shimmer-text";
import { TIER_META, type FilterTier } from "./tier-config";

export function SkillsFilterView({
  activeFilter,
  filterOpen,
  setFilterOpen,
  filteredGroups,
  filteredTotal,
  isJp,
  itemPulseRefs,
  onItemHover,
  onItemLeave,
}: {
  activeFilter: Exclude<FilterTier, null>;
  filterOpen: boolean;
  setFilterOpen: (updater: (prev: boolean) => boolean) => void;
  filteredGroups: SkillCategory[];
  filteredTotal: number;
  isJp: boolean;
  itemPulseRefs: React.MutableRefObject<Record<string, HTMLDivElement | null>>;
  onItemHover: (key: string) => void;
  onItemLeave: (key: string) => void;
}) {
  return (
    <div data-locale-blur className="flex flex-col gap-2 border-b border-(--border) pb-4">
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
                {group.items.map((item) => {
                  const key = `f-${group.id}-${item.name}`;
                  return (
                    <li
                      key={item.name}
                      onMouseEnter={() => onItemHover(key)}
                      onMouseLeave={() => onItemLeave(key)}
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
                            itemPulseRefs.current[key] = el;
                          }}
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-(--accent) to-transparent"
                          style={{ transform: "translateX(-100%)", opacity: 0 }}
                        />
                      </span>
                      <span className="font-light text-xs text-(--subtext)/35 shrink-0">
                        {isJp ? item.levelJp || item.level : item.level}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
