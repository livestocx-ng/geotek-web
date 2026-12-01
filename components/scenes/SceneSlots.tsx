"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { posters } from "@/content/media";
import { useHydrated } from "@/components/motion/useHydrated";
import { useMotionAllowed } from "@/components/motion/useMotionAllowed";
import type { SceneTarget } from "./HeroScene";
import { useSceneActive } from "./useSceneActive";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });
const StrataScene = dynamic(() => import("./StrataScene"), { ssr: false });
const MapScene = dynamic(() => import("./MapScene"), { ssr: false });

function Poster({ src, contain = false }: { src: string; contain?: boolean }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      unoptimized
      className={contain ? "scene__poster scene__poster--contain" : "scene__poster"}
    />
  );
}

/**
 * Shared rules for every scene:
 * the WebGL code loads only in the browser, the loop stops when the scene is off screen
 * or the tab is hidden, and reduced motion gets a still poster instead of a canvas.
 */
function useScene() {
  const ref = useRef<HTMLDivElement>(null);
  const hydrated = useHydrated();
  const allowed = useMotionAllowed();
  const running = useSceneActive(ref);
  return { ref, running, live: allowed, still: hydrated && !allowed };
}

export function HeroSceneSlot({ active, target }: { active: number; target: SceneTarget | null }) {
  const { ref, running, live, still } = useScene();
  const poster = <Poster src={posters.hero} />;
  return (
    <div ref={ref} className="scene" aria-hidden="true">
      {still && poster}
      {live && (
        <div className="scene__live">
          <HeroScene running={running} active={active} target={target} fallback={poster} />
        </div>
      )}
    </div>
  );
}

export function StrataSceneSlot() {
  const { ref, running, live, still } = useScene();
  const poster = <Poster src={posters.strata} contain />;
  return (
    <div ref={ref} className="scene" aria-hidden="true">
      {still && poster}
      {live && (
        <div className="scene__live">
          <StrataScene running={running} fallback={poster} />
        </div>
      )}
    </div>
  );
}

export function MapSceneSlot() {
  const { ref, running, live, still } = useScene();
  const poster = <Poster src={posters.map} contain />;
  return (
    <div ref={ref} className="scene" aria-hidden="true">
      {still && poster}
      {live && (
        <div className="scene__live">
          <MapScene running={running} fallback={poster} />
        </div>
      )}
    </div>
  );
}
