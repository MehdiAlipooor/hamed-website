"use client";

import dynamic from "next/dynamic";
import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  PROJECTS_INTRO_EYEBROW,
  PROJECTS_INTRO_HEADING,
} from "./projectsData";

gsap.registerPlugin(ScrollTrigger);

const QomMapCanvas = dynamic(
  () =>
    import("./qomMap/QomMapCanvas").then((mod) => mod.QomMapCanvas),
  { ssr: false },
);

export function QomProjectsMapSection() {
  useLayoutEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    refresh();
    window.addEventListener("resize", refresh);
    return () => window.removeEventListener("resize", refresh);
  }, []);

  return (
    <section
      id="projects"
      className="qom-projects w-full bg-surface-light"
      aria-label="پروژه‌های قم"
    >
      <div className="px-[5vw] pt-16 pb-8 md:pt-20 md:pb-10">
        <p className="text-eye-brow text-xs font-medium tracking-wide text-ink-muted">
          {PROJECTS_INTRO_EYEBROW}
        </p>
        <h2 className="mt-4 max-w-2xl text-2xl leading-snug font-medium tracking-tight text-ink md:text-3xl">
          {PROJECTS_INTRO_HEADING}
        </h2>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-muted">
          نقشه ساده قم؛ با اسکرول بالای شهر بروید و پروژه‌های مشخص‌شده را ببینید.
          داده نقشه © مشارکت‌کنندگان OpenStreetMap
        </p>
      </div>

      <div
        className="qom-projects-track"
        style={{ height: "290vh" }}
      >
        <div className="qom-projects-stage">
          <QomMapCanvas />
        </div>
      </div>
    </section>
  );
}