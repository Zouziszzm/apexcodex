"use client";

import React, { useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { DiaTextReveal } from "./dia-text-rv";
import { AnimatedGradientText } from "./animated-gradient-text";
import { useLocale } from "@/app/contexts/LocaleContext";
import { UI_COPY } from "@/data/i18n";

export const Footer = () => {
  const { locale } = useLocale();
  const pathname = usePathname();
  const copy = UI_COPY[locale];
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const baseDelay =
    pathname === "/"
      ? 4.55
      : pathname === "/skills"
        ? 3.05
        : pathname === "/projects"
          ? 1.15
          : 3.25;

  useGSAP(
    () => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0, transformOrigin: "left" },
          {
            scaleX: 1,
            duration: 1.0,
            delay: Math.max(0, baseDelay - 0.15),
            ease: "power4.inOut",
          },
        );
      }
    },
    { scope: footerRef, dependencies: [pathname] },
  );

  return (
    <footer key={pathname} ref={footerRef} className="relative w-full py-8 mt-auto">
      <div
        ref={lineRef}
        className="absolute top-0 left-0 w-full h-px bg-(--border)/30"
        style={{ transform: "scaleX(0)", transformOrigin: "left" }}
      />
      <div
        data-locale-blur
        className="max-w-[1440px] mx-auto px-6 flex flex-col items-center gap-1"
      >
        <p className="font-body-sm text-[12px] font-light text-(--subtext)">
          <DiaTextReveal delay={baseDelay} duration={0.8} textColor="var(--subtext)">
            <AnimatedGradientText speed={1.5}>
              {copy.footerMadeBy}
            </AnimatedGradientText>
          </DiaTextReveal>
        </p>
        <p className="font-body-sm text-[11px] font-light text-(--subtext)">
          <DiaTextReveal
            text={copy.footerRights(currentYear)}
            delay={baseDelay + 0.15}
            duration={0.8}
            textColor="var(--subtext)"
          />
        </p>
      </div>
    </footer>
  );
};
