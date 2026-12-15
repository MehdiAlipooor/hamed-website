"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useLoader } from "@react-three/fiber";
import * as THREE from "three";
import {
  QOM_MAP_BOUNDS,
  QOM_MAP_CENTER,
  QOM_MAP_SIZE,
} from "@/lib/qom/mapBounds";
import { domeHeight } from "@/lib/qom/projection";
import mapTextureSrc from "@/sources/qom-map-light.jpg";

export function QomMapSurface() {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useLoader(THREE.TextureLoader, mapTextureSrc.src);

  useLayoutEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
  }, [texture]);

  const geometry = useMemo(() => {
    const { width, depth } = QOM_MAP_SIZE;
    const { minX, minY, maxY } = QOM_MAP_BOUNDS;
    const geo = new THREE.PlaneGeometry(width, depth, 96, 96);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;

    for (let i = 0; i < pos.count; i += 1) {
      const lx = pos.getX(i);
      const lz = pos.getZ(i);
      const worldX = QOM_MAP_CENTER.x + lx;
      const localY = QOM_MAP_CENTER.y - lz;

      pos.setY(i, domeHeight(worldX, -localY));

      const u = THREE.MathUtils.clamp((worldX - minX) / width, 0, 1);
      const v = THREE.MathUtils.clamp(1 - (localY - minY) / (maxY - minY), 0, 1);
      uv.setXY(i, u, v);
    }

    uv.needsUpdate = true;
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      position={[QOM_MAP_CENTER.x, 0, -QOM_MAP_CENTER.y]}
    >
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}