"use client";

import { type RefObject, useEffect, useRef, useState } from "react";
import { preloadMapCardImages } from "./preloadMapCardImages";

/**
 * Avoid mounting WebGL until the stage is near the viewport, and skip the
 * Strict Mode mount/unmount cycle that rapid-fire creates/disposes contexts.
 */
export function useQomMapCanvasGate(
  containerRef: RefObject<HTMLElement | null>,
) {
  const strictModeLatch = useRef(false);
  const [clientReady, setClientReady] = useState(false);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    if (strictModeLatch.current) return;
    strictModeLatch.current = true;
    preloadMapCardImages();
    setClientReady(true);
  }, []);

  useEffect(() => {
    if (!clientReady) return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setActivated(true);
        }
      },
      { rootMargin: "160px 0px 320px 0px", threshold: 0.02 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [clientReady, containerRef]);

  return clientReady && activated;
}