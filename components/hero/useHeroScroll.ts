import { type RefObject, useEffect, useRef } from "react";

function clamp01(value: number) {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

export function useHeroScroll(heroRef: RefObject<HTMLElement | null>) {
  const rafRef = useRef(0);
  const geomRef = useRef({ top: 0, h: 1 });

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const measure = () => {
      const rect = hero.getBoundingClientRect();
      geomRef.current = {
        top: rect.top + window.scrollY,
        h: rect.height,
      };
    };

    const apply = () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const img = hero.querySelector<HTMLElement>("[data-hero-img]");
      const fades = hero.querySelectorAll<HTMLElement>("[data-hero-fade]");

      if (reduced) {
        if (img) img.style.transform = "";
        fades.forEach((el) => {
          el.style.opacity = "1";
        });
        return;
      }

      const { top, h } = geomRef.current;
      const progress = clamp01((window.scrollY - top) / h);

      if (img) {
        img.style.transform = `translate3d(0, ${progress * 30}%, 0) scale(${1 + progress * 0.18})`;
      }

      fades.forEach((el) => {
        el.style.opacity =
          progress > 0 ? String(Math.max(0, 1 - progress * 1.6)) : "1";
      });
    };

    const tick = () => {
      rafRef.current = 0;
      apply();
    };

    const onScroll = () => {
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const remeasure = () => {
      measure();
      apply();
    };

    measure();
    apply();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", remeasure);
    window.addEventListener("load", remeasure);

    const ro = new ResizeObserver(remeasure);
    ro.observe(hero);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    motionQuery.addEventListener("change", apply);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", remeasure);
      window.removeEventListener("load", remeasure);
      ro.disconnect();
      motionQuery.removeEventListener("change", apply);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [heroRef]);
}