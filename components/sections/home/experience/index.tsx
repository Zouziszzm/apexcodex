"use client";

import React, { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DiaTextReveal } from "@/components/ui/dia-text-rv";
import { ChevronDown } from "lucide-react";
import { setAccordionOpen } from "@/lib/animate-accordion";
import { jobs, companySpans } from "@/data/experience";
import { getDuration } from "@/lib/experience";
import { useLocale } from "@/app/contexts/LocaleContext";
import { JOB_TRANSLATIONS_JP, UI_COPY } from "@/data/i18n";
import { ExperienceHintDoodle } from "@/components/ui/editorial-doodles";
import { RoleItem } from "./role-item";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const ExperienceSection = () => {
  const { locale } = useLocale();
  const copy = UI_COPY[locale];
  const isJp = locale === "jp";
  const containerRef = useRef<HTMLDivElement>(null);
  const headerLineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLElement | null)[]>([]);
  const titleLinesRef = useRef<(HTMLElement | null)[]>([]);
  const dividerLinesRef = useRef<(HTMLElement | null)[]>([]);
  const dividerPulseRefs = useRef<(HTMLElement | null)[]>([]);
  const rolesRefs = useRef<(HTMLDivElement | null)[]>([]);

  const expandedRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<HTMLDivElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [expandedJobIndices, setExpandedJobIndices] = useState<
    Record<number, boolean>
  >({});
  const expandedJobIndicesRef = useRef<Record<number, boolean>>({});
  const isExpandedRef = useRef(false);

  // Merge intervals to avoid double-counting any overlapping periods
  // Excludes non-technical experience and accurately calculates total technical experience
  const sortedSpans = [...companySpans]
    .filter((span) => span.isTechnical !== false)
    .map((span) => ({
      start: new Date(span.start),
      end: span.end === "present" ? new Date() : new Date(span.end),
    }))
    .sort((a, b) => a.start.getTime() - b.start.getTime());

  const mergedSpans: { start: Date; end: Date }[] = [];
  for (const span of sortedSpans) {
    if (mergedSpans.length === 0) {
      mergedSpans.push({ start: span.start, end: span.end });
    } else {
      const prev = mergedSpans[mergedSpans.length - 1];
      if (span.start <= prev.end) {
        if (span.end > prev.end) {
          prev.end = span.end;
        }
      } else {
        mergedSpans.push({ start: span.start, end: span.end });
      }
    }
  }

  const totalMonths = mergedSpans.reduce((acc, span) => {
    const diff =
      (span.end.getFullYear() - span.start.getFullYear()) * 12 +
      (span.end.getMonth() - span.start.getMonth());
    return acc + Math.max(0, diff);
  }, 0);

  const totalYears = Math.floor(totalMonths / 12);
  const totalRemMonths = totalMonths % 12;

  const autoCloseTimers = useRef<Record<number, NodeJS.Timeout>>({});
  const pastExpTimer = useRef<NodeJS.Timeout | null>(null);

  const toggleJobRoles = useCallback((index: number, forcedState?: boolean) => {
    const rolesContainer = rolesRefs.current[index];
    if (!rolesContainer) return;

    const isNowExpanded =
      forcedState !== undefined
        ? forcedState
        : !expandedJobIndicesRef.current[index];

    if (
      forcedState !== undefined &&
      expandedJobIndicesRef.current[index] === isNowExpanded
    ) {
      return;
    }

    expandedJobIndicesRef.current[index] = isNowExpanded;
    setExpandedJobIndices((prev) => ({ ...prev, [index]: isNowExpanded }));

    setAccordionOpen(rolesContainer, isNowExpanded, {
      marginTop: isNowExpanded ? 12 : 0,
    });
  }, []);

  const onJobHover = useCallback((index: number) => {
    if (autoCloseTimers.current[index]) {
      clearTimeout(autoCloseTimers.current[index]);
      delete autoCloseTimers.current[index];
    }

    const dividerPulse = dividerPulseRefs.current[index];
    if (dividerPulse) {
      gsap.fromTo(
        dividerPulse,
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
    }
  }, []);

  const onJobLeave = useCallback(
    (index: number) => {
      const dividerPulse = dividerPulseRefs.current[index];
      if (dividerPulse) {
        gsap.killTweensOf(dividerPulse);
        gsap.set(dividerPulse, { x: "-100%", opacity: 0 });
      }

      if (expandedJobIndicesRef.current[index]) {
        autoCloseTimers.current[index] = setTimeout(() => {
          toggleJobRoles(index);
          delete autoCloseTimers.current[index];
        }, 3000);
      }
    },
    [toggleJobRoles],
  );

  const togglePastExperience = useCallback(
    (forcedState?: boolean) => {
      const nextState =
        forcedState !== undefined ? forcedState : !isExpandedRef.current;

      if (forcedState !== undefined && isExpandedRef.current === nextState) {
        return;
      }

      isExpandedRef.current = nextState;
      setIsExpanded(nextState);

      // Clear hash from URL when closing the section
      if (!nextState && window.location.hash === "#experience-metalinex") {
        window.history.replaceState(
          null,
          document.title,
          window.location.pathname + window.location.search,
        );
      }

      if (expandedRef.current) {
        if (nextState) {
          setAccordionOpen(expandedRef.current, true, {
            onComplete: () => {
              jobs.slice(1).forEach((job, idx) => {
                if (job.roles && job.roles.length > 1) {
                  toggleJobRoles(idx + 1, true);
                }
              });
            },
          });
        } else {
          jobs.slice(1).forEach((job, idx) => {
            if (job.roles && job.roles.length > 1) {
              toggleJobRoles(idx + 1, false);
            }
          });

          setAccordionOpen(expandedRef.current, false);
        }
      }
    },
    [toggleJobRoles],
  );

  const onPastExpEnter = useCallback(() => {
    if (pastExpTimer.current) {
      clearTimeout(pastExpTimer.current);
      pastExpTimer.current = null;
    }
  }, []);

  const onPastExpLeave = useCallback(() => {
    if (isExpandedRef.current) {
      pastExpTimer.current = setTimeout(() => {
        togglePastExperience(false);
        pastExpTimer.current = null;
      }, 5000);
    }
  }, [togglePastExperience]);

  // Handle deep linking for MetaLine X
  React.useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === "#experience-metalinex") {
        setTimeout(() => {
          const metalinexIndex = 2;

          togglePastExperience(true);
          toggleJobRoles(metalinexIndex, true);

          containerRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }, 1000);
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, [toggleJobRoles, togglePastExperience]);

  useGSAP(
    () => {
      const items = itemsRef.current.filter((item) => item !== null);
      const titleLines = titleLinesRef.current.filter((line) => line !== null);
      const dividerLines = dividerLinesRef.current.filter(
        (line) => line !== null,
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 95%",
          once: true,
        },
        delay: 2.35,
      });

      tl.fromTo(
        headerLineRef.current,
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 1.5, ease: "power4.inOut" },
      );

      if (items.length > 0) {
        tl.fromTo(
          items,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: "power4.out" },
          "-=1.2",
        );
      }

      const firstLines = [titleLines[0], dividerLines[0]].filter(Boolean);
      if (firstLines.length > 0) {
        tl.fromTo(
          firstLines,
          { scaleX: 0, transformOrigin: "left" },
          { scaleX: 1, duration: 1.2, ease: "power4.inOut" },
          "-=1",
        );
      }

      tl.fromTo(
        chevronRef.current,
        { opacity: 0, x: -10 },
        { opacity: 1, x: 0, duration: 1, ease: "power2.out" },
        "-=0.6",
      );
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      data-locale-blur
      className="w-full mt-6 flex flex-col gap-2"
    >
      <div className="relative pb-2 mb-2 flex items-baseline justify-between">
        <div
          ref={headerLineRef}
          className="absolute bottom-0 left-0 w-full h-px bg-(--border)"
          style={{ transform: "scaleX(0)", transformOrigin: "left" }}
        />
        <h2 className="font-body-sm font-medium">
          <DiaTextReveal
            text={copy.experienceHeading}
            delay={2.35}
            duration={0.8}
            textColor="var(--body)"
          />
        </h2>
        <span className="font-body-sm font-medium text-(--subtext)">
          <DiaTextReveal
            text={copy.yearsUnit(totalYears, totalRemMonths)}
            delay={2.4}
            duration={1.2}
            textColor="var(--subtext)"
          />
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {/* Current Job (Always Visible) */}
        <div
          ref={(el) => {
            itemsRef.current[0] = el;
          }}
          className="flex flex-col items-start group relative w-full"
          style={{ opacity: 0, transform: "translateY(30px)" }}
          onMouseEnter={() => onJobHover(0)}
          onMouseLeave={() => onJobLeave(0)}
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col items-start gap-1 w-fit mb-2">
              <Link
                href={jobs[0].href!}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body-sm font-medium text-(--body) transition-colors flex items-center gap-2"
              >
                <DiaTextReveal
                  text={`0${jobs.length}`}
                  delay={2.55}
                  duration={0.8}
                  textColor="var(--subtext)"
                  className="opacity-40 company-reveal"
                />
                <DiaTextReveal
                  text={jobs[0].company}
                  delay={2.55}
                  duration={1.2}
                  textColor="var(--body)"
                  className="company-reveal"
                />
              </Link>
              <div
                ref={(el) => {
                  titleLinesRef.current[0] = el;
                }}
                className="w-full h-px bg-(--body) relative overflow-hidden"
                style={{ transform: "scaleX(0)", transformOrigin: "left" }}
              />
            </div>
            {jobs[0].roles && (
              <button
                onClick={() => toggleJobRoles(0)}
                className="p-2 hover:bg-white/5 transition-colors text-(--subtext) hover:text-(--body)"
                aria-expanded={!!expandedJobIndices[0]}
                aria-label={
                  expandedJobIndices[0] ? "Collapse roles" : "Expand roles"
                }
              >
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${expandedJobIndices[0] ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
            )}
          </div>

          {jobs[0].roles ? (
            <div className="w-full">
              <RoleItem
                role={jobs[0].roles[0]}
                index={0}
                total={jobs[0].roles.length}
                isMain={true}
              />
              <div
                ref={(el) => {
                  rolesRefs.current[0] = el;
                }}
                className="overflow-hidden w-full"
                style={{ height: 0, opacity: 0 }}
              >
                {jobs[0].roles.slice(1).map((role, rIdx) => (
                  <RoleItem
                    key={rIdx + 1}
                    role={role}
                    index={rIdx + 1}
                    total={jobs[0].roles!.length}
                    isMain={false}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="w-full">
              <RoleItem
                role={{
                  position:
                    (isJp && JOB_TRANSLATIONS_JP[jobs[0].company]?.position) ||
                    jobs[0].position!,
                  duration: getDuration(jobs[0], locale),
                  dateRange:
                    (isJp && JOB_TRANSLATIONS_JP[jobs[0].company]?.dateRange) ||
                    jobs[0].dateRange!,
                  description: jobs[0].description,
                }}
                index={0}
                total={1}
                isMain={true}
              />
            </div>
          )}

          <div
            ref={(el) => {
              dividerLinesRef.current[0] = el;
            }}
            className="absolute bottom-0 left-0 w-full h-px overflow-hidden bg-(--border)/40"
            style={{ transform: "scaleX(0)", transformOrigin: "left" }}
          >
            <div
              ref={(el) => {
                dividerPulseRefs.current[0] = el;
              }}
              className="line-pulse"
            />
          </div>
        </div>

        {/* Past Experience Section Wrapper for Auto-Close Tracking */}
        <div
          className="flex flex-col gap-2 w-full"
          onMouseEnter={onPastExpEnter}
          onMouseLeave={onPastExpLeave}
        >
          <div className="flex items-center gap-1 w-full">
            <button
              ref={(el) => {
                itemsRef.current[1] = el;
              }}
              onClick={() => togglePastExperience()}
              className="flex items-center gap-2 text-[12px] font-medium text-(--subtext) hover:text-(--body) transition-colors group/toggle w-fit"
              style={{ opacity: 0, transform: "translateY(30px)" }}
              aria-expanded={isExpanded}
              aria-label={
                isExpanded ? copy.hidePastExperience : copy.showPastExperience
              }
            >
              <span>
                <DiaTextReveal
                  text={copy.pastExperience}
                  delay={3.05}
                  duration={1.2}
                  textColor="var(--subtext)"
                />
              </span>
              <div ref={chevronRef} className="opacity-0">
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </div>
            </button>
            {!isExpanded && <ExperienceHintDoodle />}
          </div>

          <div
            ref={expandedRef}
            className="overflow-hidden flex flex-col gap-2 w-full"
            style={{ height: 0, opacity: 0 }}
          >
            {jobs.slice(1).map((job, idx) => {
              const index = idx + 1;
              const jpJob = isJp ? JOB_TRANSLATIONS_JP[job.company] : undefined;
              const displayCompany = jpJob?.company || job.company;
              return (
                <div
                  key={index}
                  className="flex flex-col items-start group relative w-full"
                  onMouseEnter={() => onJobHover(index)}
                  onMouseLeave={() => onJobLeave(index)}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex flex-col items-start gap-1 w-fit mb-2">
                      {job.href ? (
                        <Link
                          href={job.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-body-sm font-medium text-(--body) transition-colors flex items-center gap-2"
                        >
                          <span className="opacity-40 text-(--subtext)">
                            0{jobs.length - index}
                          </span>
                          {displayCompany}
                        </Link>
                      ) : (
                        <div className="font-body-sm font-medium text-(--body) flex items-center gap-2">
                          <span className="opacity-40 text-(--subtext)">
                            0{jobs.length - index}
                          </span>
                          {displayCompany}
                        </div>
                      )}
                      <div
                        ref={(el) => {
                          titleLinesRef.current[index] = el;
                        }}
                        className="w-full h-px bg-(--body) relative overflow-hidden"
                      />
                    </div>
                    {job.roles && (
                      <button
                        onClick={() => toggleJobRoles(index)}
                        className="p-2 hover:bg-white/5 transition-colors text-(--subtext) hover:text-(--body)"
                        aria-expanded={!!expandedJobIndices[index]}
                        aria-label={
                          expandedJobIndices[index]
                            ? "Collapse roles"
                            : "Expand roles"
                        }
                      >
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-300 ${expandedJobIndices[index] ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>

                  {job.roles ? (
                    <div className="w-full">
                      <RoleItem
                        role={{
                          ...job.roles[0],
                          position:
                            jpJob?.roles?.[0]?.position || job.roles[0].position,
                          dateRange:
                            jpJob?.roles?.[0]?.dateRange ||
                            job.roles[0].dateRange,
                          duration: getDuration(job.roles[0], locale),
                        }}
                        index={0}
                        total={job.roles.length}
                      />
                      <div
                        ref={(el) => {
                          rolesRefs.current[index] = el;
                        }}
                        className="overflow-hidden w-full"
                        style={{ height: 0, opacity: 0 }}
                      >
                        {job.roles.slice(1).map((role, rIdx) => (
                          <RoleItem
                            key={rIdx + 1}
                            role={{
                              ...role,
                              position:
                                jpJob?.roles?.[rIdx + 1]?.position ||
                                role.position,
                              dateRange:
                                jpJob?.roles?.[rIdx + 1]?.dateRange ||
                                role.dateRange,
                              duration: getDuration(role, locale),
                            }}
                            index={rIdx + 1}
                            total={job.roles!.length}
                            isMain={false}
                          />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="w-full">
                      <RoleItem
                        role={{
                          position: jpJob?.position || job.position!,
                          duration: getDuration(job, locale),
                          dateRange: jpJob?.dateRange || job.dateRange!,
                          description: job.description,
                        }}
                        index={0}
                        total={1}
                      />
                    </div>
                  )}

                  <div
                    ref={(el) => {
                      dividerLinesRef.current[index] = el;
                    }}
                    className="absolute bottom-0 left-0 w-full h-px overflow-hidden bg-(--border)/40"
                  >
                    <div
                      ref={(el) => {
                        dividerPulseRefs.current[index] = el;
                      }}
                      className="line-pulse"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
