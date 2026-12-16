"use client";

import { Suspense, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { MAP_PROJECTS } from "../mapProjects";
import { MapProjectOverlay } from "./MapProjectOverlay";
import type { ProjectScreenPosition } from "./mapOverlayTypes";
import { GlRendererCleanup } from "./GlRendererCleanup";
import { QomMapFallback } from "./QomMapFallback";
import { QomMapScene } from "./QomMapScene";

function createInitialPositions(): ProjectScreenPosition[] {
  return MAP_PROJECTS.map(() => ({ x: 0, y: 0, visible: false, opacity: 0 }));
}

export function QomMapCanvas() {
  const positionsRef = useRef<ProjectScreenPosition[]>(createInitialPositions());
  const [canvasFailed, setCanvasFailed] = useState(false);

  if (canvasFailed) {
    return <QomMapFallback />;
  }

  return (
    <div className="relative h-full w-full">
      <Canvas
        className="qom-map-canvas"
        camera={{ position: [160, 95, 4_350], fov: 62, near: 10, far: 50_000 }}
        dpr={[1, 1.35]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "default",
          failIfMajorPerformanceCaveat: false,
        }}
        onCreated={({ gl }) => {
          const context = gl.getContext();
          if (!context) {
            setCanvasFailed(true);
            return;
          }
          const onCreationError = () => setCanvasFailed(true);
          gl.domElement.addEventListener(
            "webglcontextcreationerror",
            onCreationError,
          );
        }}
      >
        <GlRendererCleanup />
        <color attach="background" args={["#f2f4f7"]} />
        <fog attach="fog" args={["#f2f4f7", 700, 5_800]} />
        <ambientLight intensity={0.85} />
        <directionalLight position={[2800, 6400, 1800]} intensity={0.35} />
        <Suspense fallback={null}>
          <QomMapScene positionsRef={positionsRef} />
        </Suspense>
      </Canvas>
      <MapProjectOverlay positionsRef={positionsRef} />
    </div>
  );
}