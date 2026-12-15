import * as THREE from "three";

/** Ground skim → high oblique overview */
const startPosition = new THREE.Vector3(160, 95, 4_350);
const endPosition = new THREE.Vector3(0, 9_200, 5_800);
const startLookAt = new THREE.Vector3(0, 8, 1_100);
const endLookAt = new THREE.Vector3(0, -320, 0);

const _position = new THREE.Vector3();
const _lookAt = new THREE.Vector3();
const _orbitOffset = new THREE.Vector3();
const _orbitSpherical = new THREE.Spherical();

/** User drag orbit around the scroll-interpolated look-at target (radians). */
let orbitAzimuth = 0;
let orbitPolar = 0;

const ORBIT_AZIMUTH_LIMIT = Math.PI * 0.62;
const ORBIT_POLAR_LIMIT = 0.2;
const ORBIT_DRAG_SENSITIVITY = 0.0042;

export function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

/** Driven directly from scroll position (works with sticky track + programmatic scroll). */
export function getMapScrollProgress(): number {
  if (typeof window === "undefined") return 0;
  const track = document.querySelector<HTMLElement>(".qom-projects-track");
  if (!track) return 0;

  const scrollable = track.offsetHeight - window.innerHeight;
  if (scrollable <= 0) return 0;

  const traveled = window.scrollY - track.offsetTop;
  return THREE.MathUtils.clamp(traveled / scrollable, 0, 1);
}

export function addMapOrbitDrag(deltaX: number, deltaY: number) {
  orbitAzimuth = THREE.MathUtils.clamp(
    orbitAzimuth - deltaX * ORBIT_DRAG_SENSITIVITY,
    -ORBIT_AZIMUTH_LIMIT,
    ORBIT_AZIMUTH_LIMIT,
  );
  orbitPolar = THREE.MathUtils.clamp(
    orbitPolar - deltaY * ORBIT_DRAG_SENSITIVITY * 0.4,
    -ORBIT_POLAR_LIMIT,
    ORBIT_POLAR_LIMIT,
  );
}

export function applyMapCameraRise(
  camera: THREE.PerspectiveCamera,
  scrollProgress: number,
) {
  const t = easeInOutCubic(THREE.MathUtils.clamp(scrollProgress, 0, 1));

  _position.lerpVectors(startPosition, endPosition, t);
  _lookAt.lerpVectors(startLookAt, endLookAt, t);

  _orbitOffset.copy(_position).sub(_lookAt);
  _orbitSpherical.setFromVector3(_orbitOffset);
  _orbitSpherical.theta += orbitAzimuth;
  _orbitSpherical.phi = THREE.MathUtils.clamp(
    _orbitSpherical.phi + orbitPolar,
    0.14,
    Math.PI / 2 - 0.07,
  );
  _position.setFromSpherical(_orbitSpherical).add(_lookAt);

  camera.position.copy(_position);
  camera.fov = THREE.MathUtils.lerp(62, 36, t);
  camera.updateProjectionMatrix();
  camera.lookAt(_lookAt);
}

export function mapCardsOpacity(scrollProgress: number) {
  const t = THREE.MathUtils.clamp((scrollProgress - 0.62) / 0.22, 0, 1);
  return t * t * (3 - 2 * t);
}