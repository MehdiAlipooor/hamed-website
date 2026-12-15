"use client";

import type { Object3D } from "three";
import type { MapProject } from "../mapProjects";
import { localToScene } from "@/lib/qom/projection";

export function MapProjectMarker({
  project,
  anchorRef,
}: {
  project: MapProject;
  anchorRef: (object: Object3D | null) => void;
}) {
  const pos = localToScene(project.localX, project.localY);

  return (
    <group position={[pos.x, pos.y, pos.z]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[58, 78, 48]} />
        <meshBasicMaterial color="#c9a227" toneMapped={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[10, 24]} />
        <meshBasicMaterial color="#f2f4f7" toneMapped={false} />
      </mesh>
      <object3D ref={anchorRef} position={[0, 120, 0]} />
    </group>
  );
}