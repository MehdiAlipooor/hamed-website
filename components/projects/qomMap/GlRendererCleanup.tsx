"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

/** Dispose scene GPU buffers; let R3F own renderer teardown to avoid double-dispose. */
export function GlRendererCleanup() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const canvas = gl.domElement;

    const onContextLost = (event: Event) => {
      event.preventDefault();
    };

    canvas.addEventListener("webglcontextlost", onContextLost, false);

    return () => {
      canvas.removeEventListener("webglcontextlost", onContextLost);

      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry?.dispose();
        const { material } = object;
        if (Array.isArray(material)) {
          material.forEach((m) => m.dispose());
        } else {
          material?.dispose();
        }
      });

      scene.clear();
    };
  }, [gl, scene]);

  return null;
}