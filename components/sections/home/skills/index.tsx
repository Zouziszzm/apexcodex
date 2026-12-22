"use client";

import { useLocale } from "@/app/contexts/LocaleContext";
import { DiaTextReveal } from "@/components/ui/dia-text-rv";
import { SkillsHintDoodle } from "@/components/ui/editorial-doodles";
import { TransitionLink } from "@/components/ui/transition-link";
import { SKILL_CATEGORIES } from "@/data/skills";

export function SkillsSection() {
  const { locale } = useLocale();
  const isJp = locale === "jp";
  const totalSkills = SKILL_CATEGORIES.reduce(
    (sum, cat) => sum + cat.items.length,
    0,
  );
  const countText = `${String(SKILL_CATEGORIES.length).padStart(2, "0")} / ${String(totalSkills).padStart(2, "0")}`;
  const punText = isJp
    ? "ADHD気質のテック好きによる技術インベントリ：船が沈まない程度には整理済み。"
    : "An ADHD-powered tech junkie's inventory: organized just enough to not sink the ship.";

  return (
    <section
      data-locale-blur
      className="w-full py-1 relative"
      aria-label="Skills"
    >
      <div className="relative flex items-baseline justify-between border-b border-(--accent)/10 pb-2 mb-3">
        <SkillsHintDoodle />
        <TransitionLink
          href="/skills"
          className="font-body-sm font-medium text-(--body) hover:text-(--accent) transition-colors flex items-center gap-2"
        >
          <DiaTextReveal
            text="02"
            delay={0.4}
            duration={1.2}
            textColor="var(--subtext)"
            className="opacity-40"
          />
          <DiaTextReveal
            text={isJp ? "スキル" : "Skills"}
            delay={0.4}
            duration={1.2}
            textColor="var(--body)"
          />
        </TransitionLink>
        <span className="font-body-sm font-medium text-(--subtext)">
          <DiaTextReveal
            text={countText}
            delay={0.4}
            duration={1.2}
            textColor="var(--subtext)"
          />
        </span>
      </div>

      <p className="font-light text-[13px] text-(--subtext) leading-relaxed">
        <DiaTextReveal
          text={punText}
          delay={0.5}
          duration={1.2}
          textColor="var(--subtext)"
        />
      </p>
    </section>
  );
}
