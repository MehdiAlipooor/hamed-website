"use client";

import { useEffect, useRef, type RefObject } from "react";
import { MAP_PROJECTS } from "../mapProjects";
import { MapProjectCard } from "./MapProjectCard";
import type { ProjectScreenPosition } from "./mapOverlayTypes";

export function MapProjectOverlay({
  positionsRef,
}: {
  positionsRef: RefObject<ProjectScreenPosition[]>;
}) {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let frame = 0;

    const tick = () => {
      const positions = positionsRef.current;
      for (let i = 0; i < MAP_PROJECTS.length; i += 1) {
        const el = cardRefs.current[i];
        const pos = positions[i];
        if (!el || !pos) continue;

        if (!pos.visible) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          continue;
        }

        el.style.opacity = String(pos.opacity);
        el.style.pointerEvents = "auto";
        el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -100%)`;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [positionsRef]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {MAP_PROJECTS.map((project, index) => (
        <div
          key={project.href}
          ref={(el) => {
            cardRefs.current[index] = el;
          }}
          className="absolute left-0 top-0 will-change-transform"
          style={{ opacity: 0 }}
        >
          <MapProjectCard project={project} />
        </div>
      ))}
    </div>
  );
}