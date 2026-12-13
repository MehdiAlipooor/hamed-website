"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { themeColors } from "@/lib/theme";
import {
  PROJECTS_INTRO_EYEBROW,
  PROJECTS_INTRO_HEADING,
} from "./projectsData";

const {
  surfaceLight,
  surfaceDark,
  ink,
  inkMuted,
  inkOnDark,
} = themeColors;

gsap.registerPlugin(ScrollTrigger);

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function measureHeadingWidth(heading: HTMLElement, text: string) {
  const savedVisibility = heading.style.visibility;
  heading.textContent = text;
  heading.style.visibility = "hidden";

  let width = heading.getBoundingClientRect().width;
  if (width < 16) {
    const parent = heading.closest<HTMLElement>(".projects-intro-component");
    width =
      parent?.getBoundingClientRect().width ??
      Math.min(672, window.innerWidth * 0.9);
  }

  heading.textContent = "";
  heading.style.visibility = savedVisibility;
  return width;
}

function splitHeadingIntoLines(heading: HTMLElement, text: string) {
  const words = text.split(/\s+/).filter(Boolean);
  const maxWidth = measureHeadingWidth(heading, text);

  const probe = document.createElement("span");
  probe.style.visibility = "hidden";
  probe.style.position = "absolute";
  probe.style.whiteSpace = "pre";
  probe.style.font = getComputedStyle(heading).font;
  probe.style.letterSpacing = getComputedStyle(heading).letterSpacing;
  document.body.appendChild(probe);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    probe.textContent = candidate;
    if (probe.offsetWidth > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);

  document.body.removeChild(probe);
  heading.textContent = "";

  const masks: HTMLElement[] = [];
  lines.forEach((line) => {
    const mask = document.createElement("div");
    mask.className = "intro-line-mask";
    const inner = document.createElement("span");
    inner.className = "intro-line";
    inner.textContent = line;
    mask.appendChild(inner);
    heading.appendChild(mask);
    masks.push(inner);
  });

  return masks;
}

function setupIntroThemeScroll(
  section: HTMLElement,
  heading: HTMLElement,
  lines: HTMLElement[],
) {
  const eyebrow = section.querySelector<HTMLElement>(".text-eye-brow");
  const textTargets = lines;

  const applyDark = (dark: boolean) => {
    section.classList.toggle("is-dark", dark);
    document.body.classList.toggle("is-projects-dark", dark);
  };

  if (prefersReducedMotion()) {
    applyDark(true);
    gsap.set(section, { backgroundColor: surfaceDark });
    gsap.set(textTargets, { color: inkOnDark });
    if (eyebrow) {
      gsap.set(eyebrow, { color: inkMuted });
    }
    return () => {
      document.body.classList.remove("is-projects-dark");
    };
  }

  gsap.set(section, { backgroundColor: surfaceLight });
  gsap.set(textTargets, { color: ink });
  if (eyebrow) {
    gsap.set(eyebrow, { color: inkMuted });
  }

  const theme = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "42% top",
      scrub: true,
      onUpdate: (self) => applyDark(self.progress > 0.65),
    },
  });

  theme.to(section, { backgroundColor: surfaceDark, ease: "none" }, 0);
  theme.to(textTargets, { color: inkOnDark, ease: "none" }, 0);
  if (eyebrow) {
    theme.to(eyebrow, { color: inkMuted, ease: "none" }, 0);
  }

  return () => {
    theme.scrollTrigger?.kill();
    theme.kill();
    document.body.classList.remove("is-projects-dark");
  };
}

export function ProjectsIntro() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    if (!section || !heading) return;

    const lines = splitHeadingIntoLines(heading, PROJECTS_INTRO_HEADING);
    const cleanupTheme = setupIntroThemeScroll(section, heading, lines);

    let cleanupReveal: (() => void) | undefined;

    if (prefersReducedMotion()) {
      gsap.set(lines, { y: 0 });
    } else {
      const ctx = gsap.context(() => {
        gsap.from(lines, {
          y: "105%",
          duration: 0.9,
          stagger: 0.04,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        });
      }, section);
      cleanupReveal = () => ctx.revert();
    }

    return () => {
      cleanupReveal?.();
      cleanupTheme?.();
    };
  }, []);

  return (
    <div ref={sectionRef} className="project-intro">
      <div className="project-intro-sticky">
        <div className="padding-global">
          <div className="container-large">
            <div className="padding-section-large">
              <div className="projects-intro-component">
                <div className="eye-brow-container medium">
                  <div className="text-eye-brow text-color-grey">
                    {PROJECTS_INTRO_EYEBROW}
                  </div>
                </div>
                <h3
                  ref={headingRef}
                  className="heading-medium"
                  aria-label={PROJECTS_INTRO_HEADING}
                  suppressHydrationWarning
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}