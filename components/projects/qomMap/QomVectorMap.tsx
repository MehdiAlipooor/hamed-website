"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import earcut from "earcut";
import { QOM_MAP_CENTER, QOM_MAP_SIZE } from "@/lib/qom/mapBounds";
import {
  easeInOutCubic,
  getMapScrollProgress,
} from "@/lib/qom/mapCamera";
import { domeHeight, localToScene } from "@/lib/qom/projection";
import vectorMap from "@/data/qom-vector-map.json";

const BASE_COLOR = "#f0f2f5";
const BUILDING_COLOR = "#cccccc";
const ROAD_COLOR_UNDER = "#fff";
const ROAD_COLOR_ABOVE = "#999";

const _roadColorUnder = new THREE.Color(ROAD_COLOR_UNDER);
const _roadColorAbove = new THREE.Color(ROAD_COLOR_ABOVE);
const _roadColorScratch = new THREE.Color();

const ROAD_WIDTH_SCALE = 5.2;
/** Wider ribbons visible when the camera skims under the map (fade out on rise). */
const ROAD_SKIM_WIDTH_SCALE = 10.5;
const BUILDING_LIFT = 1.1;
const ROAD_LIFT = 2.4;

type VectorMapData = {
  roads: { w: number; pts: number[][] }[];
  buildings: { pts: number[][] }[];
};

const _v0 = new THREE.Vector3();
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _pa = new THREE.Vector3();
const _pb = new THREE.Vector3();
const _tangent = new THREE.Vector3();
const _normal = new THREE.Vector3();
const _widthAxis = new THREE.Vector3();

function scenePoint(x: number, y: number, lift: number) {
  const p = localToScene(x, y);
  return new THREE.Vector3(p.x, p.y + lift, p.z);
}

/** Outward normal of the dome at a map point (for ribbons that sit on the surface). */
function domeNormalAt(x: number, y: number, target: THREE.Vector3) {
  const z = -y;
  const strength = 1.45e-7;
  target.set(2 * strength * x, 1, 2 * strength * z).normalize();
  return target;
}

function buildBaseGeometry() {
  const { width, depth } = QOM_MAP_SIZE;
  const geo = new THREE.PlaneGeometry(width, depth, 72, 72);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const lx = pos.getX(i);
    const lz = pos.getZ(i);
    const worldX = QOM_MAP_CENTER.x + lx;
    const localY = QOM_MAP_CENTER.y - lz;
    pos.setY(i, domeHeight(worldX, -localY) - 0.35);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

function buildRoadGeometry(
  roads: VectorMapData["roads"],
  widthScale = ROAD_WIDTH_SCALE,
) {
  const positions: number[] = [];
  const indices: number[] = [];
  let vertex = 0;

  for (const road of roads) {
    const halfW = (road.w * widthScale) / 2;
    const pts = road.pts;
    for (let i = 0; i < pts.length - 1; i += 1) {
      const ax = pts[i][0];
      const ay = pts[i][1];
      const bx = pts[i + 1][0];
      const by = pts[i + 1][1];
      const dx = bx - ax;
      const dy = by - ay;
      const len = Math.hypot(dx, dy);
      if (len < 0.5) continue;

      _pa.copy(scenePoint(ax, ay, ROAD_LIFT));
      _pb.copy(scenePoint(bx, by, ROAD_LIFT));
      _tangent.subVectors(_pb, _pa);
      if (_tangent.lengthSq() < 1e-6) continue;
      _tangent.normalize();

      const midX = (ax + bx) / 2;
      const midY = (ay + by) / 2;
      domeNormalAt(midX, midY, _normal);
      _widthAxis.crossVectors(_tangent, _normal).normalize();
      if (_widthAxis.lengthSq() < 1e-6) continue;
      _widthAxis.multiplyScalar(halfW);

      _v0.copy(_pa).add(_widthAxis);
      _v1.copy(_pb).add(_widthAxis);
      _v2.copy(_pb).sub(_widthAxis);
      _v3.copy(_pa).sub(_widthAxis);

      for (const c of [_v0, _v1, _v2, _v3]) {
        positions.push(c.x, c.y, c.z);
      }

      indices.push(
        vertex,
        vertex + 1,
        vertex + 2,
        vertex,
        vertex + 2,
        vertex + 3,
      );
      vertex += 4;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildBuildingGeometry(buildings: VectorMapData["buildings"]) {
  const positions: number[] = [];
  const indices: number[] = [];
  let vertex = 0;

  for (const building of buildings) {
    const ring = building.pts;
    if (ring.length < 4) continue;

    const flat: number[] = [];
    for (const pt of ring) {
      flat.push(pt[0], pt[1]);
    }

    let tri: number[];
    try {
      tri = earcut(flat);
    } catch {
      continue;
    }
    if (tri.length < 3) continue;

    const baseVertex = vertex;
    for (let i = 0; i < flat.length; i += 2) {
      const p = scenePoint(flat[i], flat[i + 1], BUILDING_LIFT);
      positions.push(p.x, p.y, p.z);
      vertex += 1;
    }

    for (const idx of tri) {
      indices.push(baseVertex + idx);
    }
  }

  if (positions.length === 0) {
    return null;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function QomVectorMap() {
  const data = vectorMap as VectorMapData;
  const roadMaterialRef = useRef<THREE.MeshBasicMaterial>(null);
  const roadSkimMaterialRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(() => {
    const t = easeInOutCubic(getMapScrollProgress());

    const skimMat = roadSkimMaterialRef.current;
    if (skimMat) {
      skimMat.opacity = THREE.MathUtils.lerp(
        1,
        0,
        THREE.MathUtils.smoothstep(0, 0.55, t),
      );
    }

    const material = roadMaterialRef.current;
    if (material) {
      _roadColorScratch.copy(_roadColorUnder).lerp(_roadColorAbove, t);
      material.color.copy(_roadColorScratch);
    }
  });

  const baseGeometry = useMemo(() => buildBaseGeometry(), []);

  const roadSkimGeometry = useMemo(
    () => buildRoadGeometry(data.roads, ROAD_SKIM_WIDTH_SCALE),
    [data.roads],
  );

  const roadGeometry = useMemo(
    () => buildRoadGeometry(data.roads),
    [data.roads],
  );

  const buildingGeometry = useMemo(
    () =>
      data.buildings.length > 0 ? buildBuildingGeometry(data.buildings) : null,
    [data.buildings],
  );

  return (
    <group position={[QOM_MAP_CENTER.x, 0, -QOM_MAP_CENTER.y]}>
      <mesh geometry={baseGeometry} renderOrder={0}>
        <meshBasicMaterial color={BASE_COLOR} toneMapped={false} fog={false} />
      </mesh>
      {buildingGeometry ? (
        <mesh geometry={buildingGeometry} renderOrder={1}>
          <meshBasicMaterial
            color={BUILDING_COLOR}
            toneMapped={false}
            fog={false}
            polygonOffset
            polygonOffsetFactor={1}
            polygonOffsetUnits={1}
          />
        </mesh>
      ) : null}
      <mesh geometry={roadSkimGeometry} renderOrder={2}>
        <meshBasicMaterial
          ref={roadSkimMaterialRef}
          color={ROAD_COLOR_UNDER}
          toneMapped={false}
          fog={false}
          transparent
          opacity={1}
          side={THREE.DoubleSide}
          polygonOffset
          polygonOffsetFactor={-1}
          polygonOffsetUnits={-1}
          depthWrite
        />
      </mesh>
      <mesh geometry={roadGeometry} renderOrder={3}>
        <meshBasicMaterial
          ref={roadMaterialRef}
          color={ROAD_COLOR_UNDER}
          toneMapped={false}
          fog={false}
          side={THREE.DoubleSide}
          polygonOffset
          polygonOffsetFactor={-2}
          polygonOffsetUnits={-2}
          depthWrite
        />
      </mesh>
    </group>
  );
}