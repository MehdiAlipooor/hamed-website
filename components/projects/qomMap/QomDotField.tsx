"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import dotData from "@/data/qom-dots.json";
import { localToScene } from "@/lib/qom/projection";

type Dot = { x: number; y: number; w: number; kind: string };

const MAJOR = new THREE.Color("#6f6962");
const ARTERIAL = new THREE.Color("#8a837a");
const STREET = new THREE.Color("#b8b2aa");
const FILL = new THREE.Color("#d4cfc6");

function kindColor(kind: string) {
  if (kind === "major") return MAJOR;
  if (kind === "arterial") return ARTERIAL;
  if (kind === "street") return STREET;
  return FILL;
}

function dotRadius(kind: string, w: number) {
  if (kind === "major") return 30;
  if (kind === "arterial") return 22;
  if (kind === "street") return 16;
  if (kind === "fill") return 11;
  return 14 + w * 8;
}

export function QomDotField() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dots = dotData.dots as Dot[];

  const geometry = useMemo(() => new THREE.SphereGeometry(1, 5, 5), []);
  const material = useMemo(
    () => new THREE.MeshBasicMaterial({ toneMapped: false }),
    [],
  );

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const matrix = new THREE.Matrix4();
    const scale = new THREE.Vector3();

    dots.forEach((dot, index) => {
      const { x, y, z } = localToScene(dot.x, dot.y);
      const size = dotRadius(dot.kind, dot.w);
      scale.set(size, size, size);
      matrix.compose(
        new THREE.Vector3(x, y, z),
        new THREE.Quaternion(),
        scale,
      );
      mesh.setMatrixAt(index, matrix);
      mesh.setColorAt(index, kindColor(dot.kind));
    });

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [dots]);

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, dots.length]}
      frustumCulled={false}
    />
  );
}