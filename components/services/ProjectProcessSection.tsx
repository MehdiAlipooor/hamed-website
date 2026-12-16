"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  // PROCESS_SECTION_LABEL,
  PROCESS_STAGES,
  type ProcessStage,
} from "./processStages";

gsap.registerPlugin(ScrollTrigger);

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function ProcessCopyPanel({
  stage,
  fadeKey,
}: {
  stage: ProcessStage;
  fadeKey: number;
}) {
  return (
    <div key={fadeKey} className="process-copy-fade">
      <p className="process-headline">{stage.headline}</p>

      <div className="mt-10 flex flex-wrap items-center gap-3 md:mt-12">
        {/* <span className="rounded-sm bg-surface-dark px-2 py-1 font-mono text-[11px] font-medium tracking-wide text-ink-on-dark md:text-xs">
          {stage.badge}
        </span>
        <span className="font-mono text-[11px] tracking-wide text-ink-muted md:text-xs">
          {stage.meta}
        </span> */}
      </div>

      {stage.title !== stage.headline ? (
        <h3 className="mt-5 text-xl font-medium tracking-tight text-ink md:text-2xl">
          {stage.title}
        </h3>
      ) : null}
      <p
        className={`max-w-md text-sm leading-relaxed text-ink-muted md:text-[0.95rem] ${stage.title !== stage.headline ? "mt-4" : "mt-5"}`}
      >
        {stage.description}
      </p>
    </div>
  );
}

const STAGE_COUNT = PROCESS_STAGES.length;

export function ProjectProcessSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = Math.min(activeIndex, STAGE_COUNT - 1);
  const stage = PROCESS_STAGES[safeIndex] ?? PROCESS_STAGES[0];

  useLayoutEffect(() => {
    setActiveIndex((prev) => Math.min(prev, STAGE_COUNT - 1));
  }, [STAGE_COUNT]);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track || STAGE_COUNT === 0) return;

    if (prefersReducedMotion()) {
      setActiveIndex(STAGE_COUNT - 1);
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const progress = Math.min(1, Math.max(0, self.progress));
        const idx = Math.min(
          STAGE_COUNT - 1,
          Math.floor(progress * STAGE_COUNT),
        );
        setActiveIndex(idx);
      },
    });

    ScrollTrigger.refresh();

    return () => {
      trigger.kill();
    };
  }, [STAGE_COUNT]);

  return (
    <section
      id="services"
      className="project-process w-full"
      aria-label="مسیر اجرای پروژه"
    >
      <div
        ref={trackRef}
        className="project-process-track"
        style={{ height: `${STAGE_COUNT * 100}vh` }}
      >
        <div className="project-process-sticky">
          <div className="project-process-grid">
            <div className="project-process-copy">
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-block size-2 shrink-0 bg-hero-accent"
                  aria-hidden
                />
                {/* <span className="font-mono text-[11px] tracking-wide text-ink-muted md:text-xs">
                  {PROCESS_SECTION_LABEL}
                </span> */}
              </div>

              <div className="mt-10 md:mt-14">
                <ProcessCopyPanel stage={stage} fadeKey={safeIndex} />
              </div>
            </div>

            <div className="project-process-visual">
              {PROCESS_STAGES.map((item, index) => (
                <figure
                  key={item.badge}
                  className={`process-visual-layer ${index === safeIndex ? "is-active" : ""}`}
                >
                  <Image
                    src={item.image.src}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    priority={index === 0}
                  />
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}