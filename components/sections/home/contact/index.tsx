"use client";

import React, { useCallback, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DiaTextReveal } from "@/components/ui/dia-text-rv";
import { socialLinks } from "@/data/socials";
import { useLocale } from "@/app/contexts/LocaleContext";
import { UI_COPY } from "@/data/i18n";
import { DoodleUnderline } from "@/components/ui/editorial-doodles";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const ContactSection = () => {
  const { locale } = useLocale();
  const copy = UI_COPY[locale];
  const containerRef = useRef<HTMLDivElement>(null);
  const headerLineRef = useRef<HTMLDivElement>(null);
  const linkLinesRef = useRef<(HTMLDivElement | null)[]>([]);
  const pulseRefs = useRef<(HTMLDivElement | null)[]>([]);

  const onHover = useCallback((index: number) => {
    const pulse = pulseRefs.current[index];
    if (pulse) {
      gsap.fromTo(
        pulse,
        { x: "-100%", opacity: 0 },
        {
          x: "100%",
          opacity: 1,
          duration: 1,
          repeat: -1,
          repeatDelay: 0.2,
          ease: "power2.inOut",
        },
      );
    }
  }, []);

  const onLeave = useCallback((index: number) => {
    const pulse = pulseRefs.current[index];
    if (pulse) {
      gsap.killTweensOf(pulse);
      gsap.set(pulse, { x: "-100%", opacity: 0 });
    }
  }, []);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 100%",
          toggleActions: "play none none none",
        },
        delay: 4.05,
      });

      tl.fromTo(
        headerLineRef.current,
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 1.5, ease: "power4.inOut" },
      );

      const lines = linkLinesRef.current.filter(Boolean);
      if (lines.length > 0) {
        tl.fromTo(
          lines,
          { scaleX: 0, transformOrigin: "left" },
          { scaleX: 1, duration: 1, stagger: 0.1, ease: "power4.inOut" },
          "-=0.5",
        );
      }
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      data-locale-blur
      className="w-full flex flex-col gap-2 "
    >
      <div className="relative pb-2 mb-2">
        <div
          ref={headerLineRef}
          className="absolute bottom-0 left-0 w-full h-px bg-(--border)"
          style={{ transform: "scaleX(0)", transformOrigin: "left" }}
        />
        <h2 className="font-body-sm font-medium">
          <DiaTextReveal
            text={copy.contactHeading}
            delay={4.05}
            duration={1.2}
            textColor="var(--body)"
          />
        </h2>
      </div>

      <div className="flex flex-col gap-2 max-w-xl">
        <div className="flex flex-col items-start gap-0.5">
          <p className="font-light text-[13px] text-(--subtext) leading-relaxed">
            <DiaTextReveal
              text={copy.contactMessage}
              delay={4.2}
              duration={0.8}
              textColor="var(--subtext)"
            />
          </p>
          <DoodleUnderline className="mt-0.5" />
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-4">
          {socialLinks.map((link, index) => (
            <div
              key={index}
              className="group relative"
              onMouseEnter={() => onHover(index)}
              onMouseLeave={() => onLeave(index)}
            >
              <Link
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body-sm font-medium text-(--body) hover:text-(--accent) transition-colors pb-1 block"
              >
                <DiaTextReveal
                  text={link.label}
                  delay={4.35 + index * 0.1}
                  duration={1}
                  textColor="var(--body)"
                />
              </Link>
              <div
                ref={(el) => {
                  linkLinesRef.current[index] = el;
                }}
                className="absolute bottom-0 left-0 w-full h-px bg-(--body) overflow-hidden"
                style={{ transform: "scaleX(0)", transformOrigin: "left" }}
              >
                <div
                  ref={(el) => {
                    pulseRefs.current[index] = el;
                  }}
                  className="line-pulse"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
