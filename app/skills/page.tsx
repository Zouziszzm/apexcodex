"use client";

import { useLocale } from "@/app/contexts/LocaleContext";
import { TransitionLink } from "@/components/ui/transition-link";
import { SKILL_CATEGORIES } from "@/data/skills";

export default function SkillsPage() {
  const { locale } = useLocale();
  const isJp = locale === "jp";

  return (
    <main className="min-h-screen w-full px-6 py-24 md:px-12 max-w-4xl mx-auto">
      <div className="mb-12">
        <TransitionLink
          href="/"
          className="text-xs uppercase tracking-widest text-(--subtext) hover:text-(--accent) transition-colors"
        >
          {isJp ? "← ホームへ戻る" : "← Back to home"}
        </TransitionLink>

        <h1 className="mt-6 font-heading-lg tracking-tight">
          {isJp ? "スキル・使用技術" : "Tools of the Trade"}
        </h1>
        <p className="mt-2 font-body-sm font-light text-(--subtext)">
          {isJp
            ? "ADHD気質のテック好きによる技術インベントリ：船が沈まない程度には整理済み。"
            : "An ADHD-powered tech junkie's inventory: organized just enough to not sink the ship."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {SKILL_CATEGORIES.map((category) => (
          <section
            key={category.id}
            className="border border-(--accent)/10 bg-(--accent)/5 p-6 flex flex-col gap-4"
          >
            <h2 className="font-heading-sm uppercase tracking-wider text-(--accent)">
              {isJp ? category.titleJp : category.title}
            </h2>
            <ul className="flex flex-col gap-2">
              {category.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-baseline justify-between gap-4 text-sm font-light"
                >
                  <span>{item.name}</span>
                  {(item.level || item.levelJp) && (
                    <span className="text-xs text-(--subtext) shrink-0">
                      {isJp ? item.levelJp || item.level : item.level}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
