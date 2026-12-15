export const QOM_CENTER = { lat: 34.639, lng: 50.876 } as const;

/** Meters from city center (x = east, y = north). */
export function lngLatToLocal(lng: number, lat: number) {
  const x =
    (lng - QOM_CENTER.lng) *
    Math.cos((QOM_CENTER.lat * Math.PI) / 180) *
    111_320;
  const y = (lat - QOM_CENTER.lat) * 110_540;
  return { x, y };
}

/** Gentle dome — far-above city curvature, not a full globe. */
export function domeHeight(x: number, z: number, strength = 1.45e-7) {
  return -strength * (x * x + z * z);
}

export function localToScene(x: number, y: number) {
  const z = -y;
  const height = domeHeight(x, z);
  return { x, y: height, z };
}