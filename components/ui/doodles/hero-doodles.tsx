"use client";

import React, { useRef } from "react";
import { useLocale } from "@/app/contexts/LocaleContext";
import { doodleEn, doodleJp } from "@/app/font";
import { cn } from "@/lib/utils";
import {
  LOCALE_HINTS,
  NAME_HINTS,
  VOXEL_HINTS,
  getSessionLocaleIdx,
  getSessionNameIdx,
  getSessionVoxelIdx,
  subscribeNoop,
} from "@/data/doodle-hints";
import { useDoodleBlurIn } from "./use-doodle-blur-in";

export function DoodleUnderline({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useDoodleBlurIn(ref as unknown as React.RefObject<HTMLElement | null>, {
    delay: 4.25,
    onScroll: true,
  });

  return (
    <svg
      ref={ref}
      data-doodle
      width="68"
      height="10"
      viewBox="0 0 68 12"
      fill="none"
      style={{ opacity: 0, filter: "blur(12px)" }}
      className={cn(
        "pointer-events-none hidden lg:block w-[52px] h-auto text-(--subtext)/65 select-none",
        className,
      )}
      aria-hidden="true"
    >
      <path d="M2 5.2 C22 2.8 46 2.8 66 4.6" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      <path d="M12 9.4 C28 8.2 44 8.3 56 9.1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function NameHintDoodle({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useDoodleBlurIn(ref, { delay: 0.0 });

  const { locale } = useLocale();
  const isJp = locale === "jp";
  const idx = React.useSyncExternalStore(subscribeNoop, getSessionNameIdx, () => 0);
  const note = NAME_HINTS[locale]?.[idx] ?? NAME_HINTS[locale][0];

  return (
    <div
      className={cn("pointer-events-none absolute bottom-[calc(100%+8px)] -left-6 xl:-left-12 hidden lg:flex", className)}
      aria-hidden="true"
    >
      <div
        ref={ref}
        data-doodle
        data-locale-blur
        style={{ opacity: 0, filter: "blur(12px)" }}
        className="flex flex-col items-start gap-0.5 whitespace-nowrap select-none text-(--subtext)/80"
      >
        <span
          className={cn(
            "leading-tight -rotate-[1.2deg] text-(--subtext)/85",
            isJp
              ? `${doodleJp.className} doodle-jp-text text-[10px] xl:text-[11px]`
              : `${doodleEn.className} doodle-en-text text-[17px] xl:text-[19px]`,
          )}
        >
          {note}
        </span>
        <svg width="28" height="26" viewBox="0 0 28 28" fill="none" className="ml-[114px] xl:ml-[138px] w-[18px] xl:w-[20px] h-auto shrink-0 text-(--subtext)/70">
          <path d="M8 2 C10 11 14.5 19 16 26" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
          <path d="M9 19.5 C12 22 14.5 24.5 16 26 C17.5 24 19.8 21 22.5 18.2" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

export function LocaleHintDoodle({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useDoodleBlurIn(ref, { delay: 0.25 });

  const { locale } = useLocale();
  const isJp = locale === "jp";
  const idx = React.useSyncExternalStore(subscribeNoop, getSessionLocaleIdx, () => 0);
  const text = LOCALE_HINTS[locale]?.[idx] ?? LOCALE_HINTS[locale][0];

  return (
    <div
      ref={ref}
      data-doodle
      data-locale-blur
      style={{ opacity: 0, filter: "blur(12px)" }}
      className={cn("pointer-events-none absolute left-1/2 -ml-2 bottom-[calc(100%+6px)] hidden lg:flex items-start gap-1.5 whitespace-nowrap select-none text-(--subtext)/75", className)}
      aria-hidden="true"
    >
      <svg width="32" height="22" viewBox="0 0 36 24" fill="none" className="w-[24px] xl:w-[28px] h-auto shrink-0 translate-y-1 text-(--subtext)/70 -scale-x-100">
        <path d="M2 3 C16 3 26 9 30 21" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        <path d="M23 17 C26 18.8 28.5 20 30 21 C31 18.5 32 15.8 33 13" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span
        className={cn(
          "leading-none -translate-y-0.5 rotate-[1.8deg] text-(--subtext)/85",
          isJp
            ? `${doodleJp.className} doodle-jp-text text-[9.5px] xl:text-[10.5px]`
            : `${doodleEn.className} doodle-en-text text-[17px] xl:text-[18px]`,
        )}
      >
        {text}
      </span>
    </div>
  );
}

export function VoxelHintDoodle({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useDoodleBlurIn(ref, { delay: 1.95 });

  const { locale } = useLocale();
  const isJp = locale === "jp";
  const idx = React.useSyncExternalStore(subscribeNoop, getSessionVoxelIdx, () => 0);
  const hint = VOXEL_HINTS[locale]?.[idx] ?? VOXEL_HINTS[locale][0];

  return (
    <div
      ref={ref}
      data-doodle
      data-locale-blur
      style={{ opacity: 0, filter: "blur(12px)" }}
      className={cn("pointer-events-none hidden lg:flex flex-col items-end gap-1 whitespace-nowrap select-none text-(--subtext)/75", className)}
      aria-hidden="true"
    >
      <span
        className={cn(
          "leading-tight -rotate-[2.5deg] text-right text-(--subtext)/85",
          isJp
            ? `${doodleJp.className} doodle-jp-text text-[9.5px] xl:text-[10.5px]`
            : `${doodleEn.className} doodle-en-text text-[17px] xl:text-[18px]`,
        )}
      >
        {hint}
      </span>
      <svg width="36" height="20" viewBox="0 0 38 20" fill="none" className="w-[26px] h-auto shrink-0 text-(--subtext)/70">
        <path d="M2 6 C13 3 23 9 34 11" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        <path d="M26 6 C29 8.5 32 10 34 11 C31 12.5 28 14.5 25 17" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
