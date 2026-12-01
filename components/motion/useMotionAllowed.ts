"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function motionAllowed() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Server and the hydration render stay still. Motion starts on the next paint. */
export function useMotionAllowed() {
  return useSyncExternalStore(subscribe, motionAllowed, () => false);
}
