"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { TIER_META, useIsDarkMode, type FilterTier } from "./tier-config";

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

export function HoverShimmerText({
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
