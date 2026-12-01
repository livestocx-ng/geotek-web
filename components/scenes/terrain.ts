/**
 * Shared geometry for the hero scene and its still poster.
 * Plain data and maths only, so scripts/make-posters.mjs can import it under Node.
 */

export const terrain = {
  width: 34,
  near: 6.5,
  far: -12,
  cols: 170,
  rows: 92,
};

export const heroCamera = {
  position: [0, 3.3, 9.6] as [number, number, number],
  target: [0, 1.05, -1] as [number, number, number],
  fov: 38,
};

/** Ground height at a point. Smooth, rolling, and cheap. */
export function heightAt(x: number, z: number) {
  return (
    0.55 * Math.sin(x * 0.35 + 1.3) * Math.cos(z * 0.4) +
    0.25 * Math.sin(x * 0.9 + z * 0.6) +
    0.12 * Math.sin(z * 1.7 - x * 0.5)
  );
}

export type NodeTone = "ok" | "alert";

/**
 * Water points on the terrain. The first five line up with the five example
 * reports in content/site.ts (home.hero.decisions), tone for tone.
 */
export const waterPoints: { x: number; z: number; tone: NodeTone }[] = [
  { x: 1.3, z: -1.2, tone: "alert" },
  { x: -2.7, z: 0.6, tone: "ok" },
  { x: 3.7, z: 1.3, tone: "ok" },
  { x: -0.9, z: -4.6, tone: "alert" },
  { x: 5.6, z: -3.4, tone: "ok" },
  { x: -5.8, z: -2.8, tone: "ok" },
  { x: 8.2, z: -0.4, tone: "ok" },
];

export const palette = {
  ink: "#050e1a",
  water: "#1767d2",
  aqua: "#3fe8cf",
  amber: "#ffb224",
  pale: "#a9d4ff",
};
