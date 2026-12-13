import { type RefObject, useEffect, useState } from "react";

function clamp01(value: number) {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

function sectionMetrics(section: HTMLElement) {
  const rect = section.getBoundingClientRect();
  return {
    sectionTop: rect.top + window.scrollY,
    sectionHeight: section.offsetHeight,
    windowHeight: window.innerHeight,
  };
}

export function useScrollWordReveal(
  sectionRef: RefObject<HTMLElement | null>,
  wordCount: number,
) {
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || wordCount === 0) return;

    let rafId = 0;

    const update = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setActiveCount(wordCount);
        return;
      }

      const { sectionTop, sectionHeight, windowHeight } = sectionMetrics(section);
      const end = sectionTop + sectionHeight - windowHeight;
      const range = end - sectionTop;
      const progress =
        range <= 0 ? 1 : clamp01((window.scrollY - sectionTop) / range);

      setActiveCount(Math.floor(progress * wordCount));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          update();
        });
      }
    };

    const remeasure = () => {
      update();
    };

    update();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", remeasure);
    window.addEventListener("load", remeasure);

    const ro = new ResizeObserver(remeasure);
    ro.observe(section);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    motionQuery.addEventListener("change", update);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", remeasure);
      window.removeEventListener("load", remeasure);
      ro.disconnect();
      motionQuery.removeEventListener("change", update);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [sectionRef, wordCount]);

  return activeCount;
}