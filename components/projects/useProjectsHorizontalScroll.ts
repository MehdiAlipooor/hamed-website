import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getHorizontalRange(
  stickyEl: HTMLElement,
  listEl: HTMLElement,
): { startX: number; endX: number } {
  const viewW = stickyEl.clientWidth;
  const startX = viewW * 0.597;
  const endX = -(listEl.scrollWidth - viewW);
  return { startX, endX };
}

export function useProjectsHorizontalScroll(
  trackRef: RefObject<HTMLElement | null>,
  stickyRef: RefObject<HTMLElement | null>,
  horizontalRef: RefObject<HTMLElement | null>,
  listRef: RefObject<HTMLElement | null>,
) {
  useLayoutEffect(() => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    const horizontal = horizontalRef.current;
    const list = listRef.current;
    if (!track || !sticky || !horizontal || !list) return;

    if (prefersReducedMotion()) {
      const { endX } = getHorizontalRange(sticky, list);
      gsap.set(horizontal, { x: endX });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        horizontal,
        {
          x: () => getHorizontalRange(sticky, list).startX,
        },
        {
          x: () => getHorizontalRange(sticky, list).endX,
          ease: "none",
          scrollTrigger: {
            trigger: track,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
    }, track);

    const refresh = () => ScrollTrigger.refresh();

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(refresh, 200);
    };

    window.addEventListener("resize", onResize);

    const images = list.querySelectorAll("img");
    const onImgLoad = () => refresh();
    images.forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", onImgLoad);
        img.addEventListener("error", onImgLoad);
      }
    });

    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }

    requestAnimationFrame(refresh);

    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimer);
      images.forEach((img) => {
        img.removeEventListener("load", onImgLoad);
        img.removeEventListener("error", onImgLoad);
      });
      ctx.revert();
    };
  }, [trackRef, stickyRef, horizontalRef, listRef]);
}