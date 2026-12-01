"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { strataColours, strataLayers } from "./strata";

type Props = { running: boolean; fallback: React.ReactNode };

const RADIUS = 1.45;
const CUT = Math.PI * 1.5;
const GAP = 0.025;
const AQUA = strataColours.aquifer;

const TOTAL = strataLayers.reduce((sum, layer) => sum + layer.height, 0);

const layers = strataLayers.map((layer, index) => {
  const above = strataLayers.slice(0, index).reduce((sum, item) => sum + item.height, 0);
  return { ...layer, y: TOTAL / 2 - above - layer.height / 2 };
});

const aquifer = layers.find((layer) => layer.id === "aquifer")!;
const boreholeBottom = aquifer.y - aquifer.height / 2 + 0.1;
const boreholeLength = TOTAL / 2 + 0.35 - boreholeBottom;

function Column() {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const glow = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const { viewport } = useThree();
  const scale = Math.min(viewport.height / 5.2, viewport.width / 4.2);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    const pulse = (Math.sin(time * 1.6) + 1) / 2;
    if (group.current) {
      // A quarter turn keeps the cut-away facing the camera while the column sways.
      group.current.rotation.y = Math.PI / 4 + Math.sin(time * 0.32) * 0.5;
    }
    glow.current.forEach((material) => {
      if (material) material.emissiveIntensity = 0.18 + pulse * 0.3;
    });
    if (ring.current) {
      const grow = 1 + pulse * 0.07;
      ring.current.scale.set(grow, grow, 1);
      (ring.current.material as THREE.MeshBasicMaterial).opacity = 0.25 + (1 - pulse) * 0.5;
    }
  });

  return (
    <group scale={scale} rotation-x={0.2}>
      <group ref={group}>
        {layers.map((layer) => {
          const colour = strataColours[layer.id];
          const glowing = layer.id === "aquifer";
          const height = layer.height - GAP;
          const surface = (face: number) => (
            <meshStandardMaterial
              ref={
                glowing
                  ? (material) => {
                      glow.current[face] = material;
                    }
                  : undefined
              }
              color={colour}
              roughness={0.85}
              emissive={glowing ? colour : "#000000"}
              emissiveIntensity={glowing ? 0.3 : 0}
              side={THREE.DoubleSide}
            />
          );
          return (
            <group key={layer.id} position-y={layer.y}>
              <mesh>
                <cylinderGeometry args={[RADIUS, RADIUS, height, 72, 1, false, 0, CUT]} />
                {surface(0)}
              </mesh>
              {/* The two flat faces of the cut, so the column reads as solid. */}
              <mesh position={[0, 0, RADIUS / 2]} rotation-y={Math.PI / 2}>
                <planeGeometry args={[RADIUS, height]} />
                {surface(1)}
              </mesh>
              <mesh position={[-RADIUS / 2, 0, 0]}>
                <planeGeometry args={[RADIUS, height]} />
                {surface(2)}
              </mesh>
            </group>
          );
        })}

        {/* Borehole, drilled down into the water-bearing band. */}
        <mesh position={[-0.42, boreholeBottom + boreholeLength / 2, 0.42]}>
          <cylinderGeometry args={[0.055, 0.055, boreholeLength, 20]} />
          <meshStandardMaterial color="#eef4f6" emissive="#eef4f6" emissiveIntensity={0.35} />
        </mesh>
        <mesh position={[-0.42, boreholeBottom, 0.42]}>
          <sphereGeometry args={[0.11, 20, 20]} />
          <meshBasicMaterial color={AQUA} />
        </mesh>

        <mesh ref={ring} position-y={aquifer.y} rotation-x={Math.PI / 2}>
          <torusGeometry args={[RADIUS + 0.16, 0.012, 8, 120]} />
          <meshBasicMaterial color={AQUA} transparent depthWrite={false} />
        </mesh>
      </group>
    </group>
  );
}

export default function StrataScene({ running, fallback }: Props) {
  return (
    <Canvas
      camera={{ position: [0, 0.4, 7.5], fov: 34, near: 0.1, far: 40 }}
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      fallback={fallback}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 5, 6]} intensity={2.2} />
      <directionalLight position={[-5, 1, 2]} intensity={0.7} color="#6ea2ec" />
      <Column />
    </Canvas>
  );
}
