"use client";

import dynamic from "next/dynamic";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useQomMapCanvasGate } from "./qomMap/useQomMapCanvasGate";
import { QomMapPlaceholder } from "./qomMap/QomMapPlaceholder";
import {
  PROJECTS_INTRO_EYEBROW,
  PROJECTS_INTRO_HEADING,
} from "./projectsData";

gsap.registerPlugin(ScrollTrigger);

const QomMapCanvas = dynamic(
  () =>
    import("./qomMap/QomMapCanvas").then((mod) => mod.QomMapCanvas),
  { ssr: false, loading: () => <QomMapPlaceholder /> },
);

export function QomProjectsMapSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const showMapCanvas = useQomMapCanvasGate(stageRef);

  useLayoutEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    refresh();
    window.addEventListener("resize", refresh);
    return () => window.removeEventListener("resize", refresh);
  }, []);

  return (
    <section
      id="projects"
      className="qom-projects w-full bg-surface-light mt-20"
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
        </p>
      </div>

      <div
        className="qom-projects-track"
        style={{ height: "290vh" }}
      >
        <div ref={stageRef} className="qom-projects-stage">
          {showMapCanvas ? <QomMapCanvas /> : <QomMapPlaceholder />}
        </div>
      </div>
    </section>
  );
}