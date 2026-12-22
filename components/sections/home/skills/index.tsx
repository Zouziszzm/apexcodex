"use client";

import { useLocale } from "@/app/contexts/LocaleContext";
import { TransitionLink } from "@/components/ui/transition-link";

export function SkillsSection() {
  const { locale } = useLocale();
  const isJp = locale === "jp";

  return (
    <section
      data-locale-blur
      className="w-full py-8 border-t border-(--accent)/10"
      aria-label="Skills"
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <h2 className="font-heading-sm uppercase tracking-widest text-(--subtext)">
            {isJp ? "スキル" : "Skills"}
          </h2>
        </div>

        <p className="font-body-sm font-light text-(--text)/80 leading-relaxed">
          {isJp
            ? "ADHD気質のテック好きによる技術インベントリ：船が沈まない程度には整理済み。"
            : "An ADHD-powered tech junkie's inventory: organized just enough to not sink the ship."}
        </p>

        <div className="pt-1">
          <TransitionLink
            href="/skills"
            className="inline-flex items-center gap-2 font-handwriting text-base text-(--accent) hover:opacity-80 transition-opacity"
          >
            <span>
              {isJp ? "使っている道具を見る →" : "check out tools of trade →"}
            </span>
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
