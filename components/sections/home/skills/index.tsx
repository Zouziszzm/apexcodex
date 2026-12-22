"use client";

import { useRef, useSyncExternalStore } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocale } from "@/app/contexts/LocaleContext";
import { DiaTextReveal } from "@/components/ui/dia-text-rv";
import { SkillsHintDoodle } from "@/components/ui/editorial-doodles";
import { TransitionLink } from "@/components/ui/transition-link";
import { SKILL_CATEGORIES } from "@/data/skills";
import {
  SKILLS_SUBTITLES_EN,
  SKILLS_SUBTITLES_JP,
} from "@/data/skills-doodles";

const noopSub = () => () => {};
let cachedHomeSubtitleIdx: number | null = null;
function getHomeSubtitleIdx(): number {
  if (cachedHomeSubtitleIdx === null) {
    cachedHomeSubtitleIdx = Math.floor(
      Math.random() * SKILLS_SUBTITLES_EN.length,
    );
  }
  return cachedHomeSubtitleIdx;
}

export function SkillsSection() {
  const { locale } = useLocale();
  const isJp = locale === "jp";
  const sectionRef = useRef<HTMLElement>(null);
  const headerLineRef = useRef<HTMLDivElement>(null);
  const punRef = useRef<HTMLParagraphElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 95%",
          once: true,
        },
        delay: 3.25,
      });
      if (headerLineRef.current) {
        tl.fromTo(
          headerLineRef.current,
          { scaleX: 0, transformOrigin: "left" },
          { scaleX: 1, duration: 1.5, ease: "power4.inOut" },
        );
      }
      if (punRef.current) {
        tl.fromTo(
          punRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" },
          "-=1.2",
        );
      }
    },
    { scope: sectionRef },
  );
  const totalSkills = SKILL_CATEGORIES.reduce(
    (sum, cat) => sum + cat.items.length,
    0,
  );
  const countText = `${String(SKILL_CATEGORIES.length).padStart(2, "0")} / ${String(totalSkills).padStart(2, "0")}`;
  const subtitleIdx = useSyncExternalStore(
    noopSub,
    getHomeSubtitleIdx,
    () => 0,
  );
  const punText = isJp
    ? SKILLS_SUBTITLES_JP[subtitleIdx]
    : SKILLS_SUBTITLES_EN[subtitleIdx];

  const onHover = () => {
    const pulse = pulseRef.current;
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

  const onLeave = () => {
    const pulse = pulseRef.current;
    if (!pulse) return;
    gsap.killTweensOf(pulse);
    gsap.set(pulse, { x: "-100%", opacity: 0 });
  };

  return (
    <section
      ref={sectionRef}
      data-locale-blur
      className="w-full py-1 relative"
      aria-label="Skills"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <div className="relative flex items-baseline justify-between pb-2 mb-3">
        <SkillsHintDoodle />
        <TransitionLink
          href="/skills"
          className="font-body-sm font-medium text-(--body) hover:text-(--accent) transition-colors flex items-center gap-2"
        >
          <DiaTextReveal
            text="02"
            delay={3.25}
            duration={0.8}
            textColor="var(--subtext)"
            className="opacity-40"
          />
          <DiaTextReveal
            text={isJp ? "スキル" : "Skills"}
            delay={3.25}
            duration={0.8}
            textColor="var(--body)"
          />
        </TransitionLink>
        <span className="font-body-sm font-medium text-(--subtext)">
          <DiaTextReveal
            text={countText}
            delay={3.35}
            duration={0.8}
            textColor="var(--subtext)"
          />
        </span>
        <div
          ref={headerLineRef}
          className="absolute bottom-0 left-0 h-px w-full overflow-hidden bg-(--border)"
          style={{ transform: "scaleX(0)", transformOrigin: "left" }}
        >
          <div
            ref={pulseRef}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-(--accent) to-transparent"
            style={{ transform: "translateX(-100%)", opacity: 0 }}
          />
        </div>
      </div>

      <p
        ref={punRef}
        className="font-light text-[13px] text-(--subtext) leading-relaxed"
        style={{ opacity: 0, transform: "translateY(30px)" }}
      >
        <DiaTextReveal
          text={punText}
          delay={3.45}
          duration={0.8}
          textColor="var(--subtext)"
        />
      </p>
    </section>
  );
}
