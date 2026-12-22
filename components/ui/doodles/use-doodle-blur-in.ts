"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { tweenBlur } from "@/lib/blur-tween";

export function useDoodleBlurIn(
  ref: React.RefObject<HTMLElement | null>,
  { delay = 0.6, onScroll = false }: { delay?: number; onScroll?: boolean } = {},
) {
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasPlayedRef.current) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      hasPlayedRef.current = true;
      gsap.set(el, { opacity: 1, y: 0 });
      el.style.filter = "";
      return;
    }

    const reveal = () => {
      if (hasPlayedRef.current) return;
      hasPlayedRef.current = true;

      gsap.fromTo(
        el,
        { opacity: 0, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay,
          ease: "power3.out",
          clearProps: "transform",
        },
      );
      tweenBlur(el, {
        from: 12,
        to: 0,
        duration: 0.8,
        delay,
        ease: "power4.out",
      });
    };

    if (!onScroll) {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal();
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, delay, onScroll]);
}
