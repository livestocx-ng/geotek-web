import * as THREE from "three";

/**
 * Round, soft-edged points sized in world units.
 * Geometry needs `position`, `aColor` (vec3), and `aSize` (float, world diameter).
 * Set `uScale` each frame with `pointScale()`.
 */
export const dotShader = {
  vertexShader: /* glsl */ `
    attribute vec3 aColor;
    attribute float aSize;
    uniform float uScale;
    varying vec3 vColor;
    void main() {
      vColor = aColor;
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * mv;
      gl_PointSize = max(aSize * uScale / -mv.z, 1.5);
    }
  `,
  fragmentShader: /* glsl */ `
    varying vec3 vColor;
    void main() {
      float d = length(gl_PointCoord - 0.5);
      float alpha = smoothstep(0.5, 0.18, d);
      gl_FragColor = vec4(vColor, alpha);
    }
  `,
};

/** Pixels per world unit at distance 1, for the current canvas and camera. */
export function pointScale(camera: THREE.Camera, heightPx: number, dpr: number) {
  const fov = (camera as THREE.PerspectiveCamera).fov ?? 40;
  return (heightPx * dpr) / (2 * Math.tan(THREE.MathUtils.degToRad(fov) / 2));
}

export function rgb(hex: string): [number, number, number] {
  const c = new THREE.Color(hex);
  return [c.r, c.g, c.b];
}
