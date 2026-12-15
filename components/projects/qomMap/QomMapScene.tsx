"use client";

import { useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { Fog, Group, Object3D, PerspectiveCamera } from "three";
import {
  applyMapCameraRise,
  getMapScrollProgress,
  mapCardsOpacity,
} from "@/lib/qom/mapCamera";
import { MAP_PROJECTS } from "../mapProjects";
import { MapProjectMarker } from "./MapProjectMarker";
import type { ProjectScreenPosition } from "./mapOverlayTypes";
import { QomVectorMap } from "./QomVectorMap";

const _projected = new THREE.Vector3();

const MOBILE_STACK_MAX_WIDTH = 767;

function useMobileCardStack() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia(`(max-width: ${MOBILE_STACK_MAX_WIDTH}px)`).matches
  );
}

export function QomMapScene({
  positionsRef,
}: {
  positionsRef: RefObject<ProjectScreenPosition[]>;
}) {
  const groupRef = useRef<Group>(null);
  const anchorRefs = useRef<(Object3D | null)[]>([]);
  const { camera, size, scene } = useThree();
  const perspectiveCamera = camera as PerspectiveCamera;

  useFrame(() => {
    const group = groupRef.current;
    if (!group) return;

    const scrollProgress = getMapScrollProgress();
    applyMapCameraRise(perspectiveCamera, scrollProgress);

    const fog = scene.fog as Fog | null;
    if (fog) {
      fog.near = THREE.MathUtils.lerp(700, 3_200, scrollProgress);
      fog.far = THREE.MathUtils.lerp(5_800, 24_000, scrollProgress);
    }

    group.rotation.x = THREE.MathUtils.lerp(-0.12, -0.5, scrollProgress);
    group.rotation.y = THREE.MathUtils.lerp(0.16, 0.02, scrollProgress);

    const cardOpacity = mapCardsOpacity(scrollProgress);
    const mobileStack = useMobileCardStack();

    for (let i = 0; i < MAP_PROJECTS.length; i += 1) {
      const anchor = anchorRefs.current[i];
      const slot = positionsRef.current[i];
      if (!anchor || !slot) continue;

      anchor.getWorldPosition(_projected);
      _projected.project(camera);

      const inView =
        _projected.z < 1 &&
        _projected.x > -1.2 &&
        _projected.x < 1.2 &&
        _projected.y > -1.25 &&
        _projected.y < 1.15;

      slot.x = (_projected.x * 0.5 + 0.5) * size.width;
      slot.y = (-_projected.y * 0.5 + 0.5) * size.height;
      slot.visible = cardOpacity > 0.04 && (mobileStack || inView);
      slot.opacity = cardOpacity;
    }
  });

  return (
    <group ref={groupRef}>
      <QomVectorMap />
      {MAP_PROJECTS.map((project, index) => (
        <MapProjectMarker
          key={`${project.href}-${index}`}
          project={project}
          anchorRef={(object) => {
            anchorRefs.current[index] = object;
          }}
        />
      ))}
    </group>
  );
}