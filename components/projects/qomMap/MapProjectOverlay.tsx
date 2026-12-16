"use client";

import { useEffect, useRef, type RefObject } from "react";
import { MAP_PROJECTS } from "../mapProjects";
import { MapProjectCard } from "./MapProjectCard";
import type { ProjectScreenPosition } from "./mapOverlayTypes";
import { preloadMapCardImages } from "./preloadMapCardImages";

const MOBILE_MAX_WIDTH = 767;
const STACK_STEP_X = 13;
const STACK_STEP_Y = 11;
const STACK_BASE_ROTATE = -7;

function isMobileOverlay() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia(`(max-width: ${MOBILE_MAX_WIDTH}px)`).matches
  );
}

export function MapProjectOverlay({
  positionsRef,
}: {
  positionsRef: RefObject<ProjectScreenPosition[]>;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    preloadMapCardImages();
  }, []);

  useEffect(() => {
    let frame = 0;

    const tick = () => {
      const positions = positionsRef.current;
      const mobile = isMobileOverlay();
      const bounds = overlayRef.current?.getBoundingClientRect();
      const centerX = bounds ? bounds.width / 2 : window.innerWidth / 2;
      const centerY = bounds ? bounds.height * 0.48 : window.innerHeight * 0.44;

      const stackOpacity = mobile
        ? Math.max(
            0,
            ...positions.map((p) => (p?.visible ? p.opacity : 0)),
          )
        : 0;
      const showMobileStack = mobile && stackOpacity > 0.04;
      const topInteractiveIndex = showMobileStack
        ? MAP_PROJECTS.length - 1
        : -1;

      for (let i = 0; i < MAP_PROJECTS.length; i += 1) {
        const el = cardRefs.current[i];
        const pos = positions[i];
        if (!el || !pos) continue;

        if (showMobileStack) {
          el.style.opacity = String(stackOpacity);
          el.style.zIndex = String(20 + i);

          const ox = i * STACK_STEP_X;
          const oy = i * STACK_STEP_Y;
          const rotate = STACK_BASE_ROTATE + i * 1.35;
          el.style.pointerEvents =
            i === topInteractiveIndex ? "auto" : "none";
          el.style.transform = `translate3d(${centerX + ox}px, ${centerY + oy}px, 0) translate(-50%, -50%) rotate(${rotate}deg)`;
          continue;
        }

        if (!pos.visible) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          el.style.zIndex = "0";
          continue;
        }

        el.style.opacity = String(pos.opacity);
        el.style.zIndex = String(20 + i);
        el.style.pointerEvents = "auto";
        el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -100%)`;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [positionsRef]);

  return (
    <div
      ref={overlayRef}
      className="qom-map-overlay pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      {MAP_PROJECTS.map((project, index) => (
        <div
          key={`${project.href}-${index}`}
          ref={(el) => {
            cardRefs.current[index] = el;
          }}
          className="qom-map-overlay-card absolute left-0 top-0 will-change-transform"
          style={{ opacity: 0 }}
        >
          <MapProjectCard project={project} />
        </div>
      ))}
    </div>
  );
}