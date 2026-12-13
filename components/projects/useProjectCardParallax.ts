import { useEffect, type RefObject } from "react";
import gsap from "gsap";

const DEPTH_MAP = [0.7, 1.5, 0.9, 1.7, 0.5, 1.3, 0.8, 1.4];
const BASE = 28;
const EASE = 0.07;

type CardState = {
  lastO: number;
};

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getP(rect: DOMRect) {
  const cn = (rect.left + rect.width / 2) / window.innerWidth;
  if (cn > 0.95 || cn < 0.05) return 0;
  if (cn >= 0.75) return gsap.utils.mapRange(0.95, 0.75, 0, 1, cn);
  if (cn <= 0.25) return gsap.utils.mapRange(0.05, 0.25, 0, 1, cn);
  return 1;
}

export function useProjectCardParallax(
  listRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const root = listRef.current;
    if (!root || prefersReducedMotion()) return;

    const cards = Array.from(
      root.querySelectorAll<HTMLElement>(".project-container"),
    ).filter((c) => !c.className.includes("is-all"));

    if (!cards.length) return;

    const states = new WeakMap<HTMLElement, CardState>();

    cards.forEach((c) => {
      c.style.willChange = "transform, opacity";
      c.style.opacity = "0.5";
      states.set(c, { lastO: -1 });
    });

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let frame = 0;

    const onMouseMove = (e: MouseEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      cx += (tx - cx) * EASE;
      cy += (ty - cy) * EASE;

      const reads = cards.map((c) => [c, c.getBoundingClientRect()] as const);

      reads.forEach(([card, rect], i) => {
        const st = states.get(card);
        if (!st) return;
        const d = DEPTH_MAP[i] ?? 1;
        card.style.transform = `translate(${cx * BASE * d}px, ${cy * BASE * d}px)`;
        const o = 0.5 + 0.5 * getP(rect);
        if (Math.abs(o - st.lastO) > 0.001) {
          st.lastO = o;
          card.style.opacity = String(o);
        }
      });

      frame = requestAnimationFrame(tick);
    };

    document.addEventListener("mousemove", onMouseMove);
    frame = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(frame);
      cards.forEach((c) => {
        c.style.willChange = "";
        c.style.transform = "";
        c.style.opacity = "";
      });
    };
  }, [listRef]);
}