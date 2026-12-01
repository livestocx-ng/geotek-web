"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { dotShader, pointScale, rgb } from "./dots";
import { mapDots, mapMarkers, mapSpan, riskColour, toMap } from "./nigeria";

type Props = { running: boolean; fallback: React.ReactNode };

const dots = mapDots();
const markers = mapMarkers.map((marker) => {
  const [x, y] = toMap(marker.lon, marker.lat);
  return { x, y, risk: marker.risk, hex: riskColour[marker.risk] };
});

function Map() {
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  const { viewport } = useThree();
  const scale = Math.min(viewport.width / (mapSpan.width + 0.6), viewport.height / (mapSpan.height - 0.4));

  const buffers = useMemo(() => {
    const count = dots.length + markers.length;
    const positions = new Float32Array(count * 3);
    const colours = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const base = rgb("#2f6fd0");
    dots.forEach(([x, y], index) => {
      positions.set([x, y, 0], index * 3);
      colours.set(base, index * 3);
      sizes[index] = 0.13;
    });
    markers.forEach((marker, index) => {
      const at = dots.length + index;
      positions.set([marker.x, marker.y, 0.02], at * 3);
      colours.set(rgb(marker.hex), at * 3);
      sizes[at] = marker.risk === "high" ? 0.42 : 0.34;
    });
    return { positions, colours, sizes };
  }, []);

  const uniforms = useMemo(() => ({ uScale: { value: 1 } }), []);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.z = Math.sin(time * 0.2) * 0.05;
      group.current.rotation.y = Math.sin(time * 0.16) * 0.14;
    }
    if (material.current) {
      material.current.uniforms.uScale.value = pointScale(
        state.camera,
        state.size.height,
        state.viewport.dpr,
      );
    }
    rings.current.forEach((ring, index) => {
      if (!ring) return;
      const speed = markers[index].risk === "high" ? 0.6 : 0.32;
      const phase = (time * speed + index * 0.19) % 1;
      const size = 0.2 + phase * (markers[index].risk === "high" ? 0.75 : 0.5);
      ring.scale.set(size, size, size);
      (ring.material as THREE.MeshBasicMaterial).opacity = (1 - phase) * 0.9;
    });
  });

  return (
    <group scale={scale} rotation-x={-0.5}>
      <group ref={group}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[buffers.positions, 3]} />
            <bufferAttribute attach="attributes-aColor" args={[buffers.colours, 3]} />
            <bufferAttribute attach="attributes-aSize" args={[buffers.sizes, 1]} />
          </bufferGeometry>
          <shaderMaterial
            ref={material}
            args={[{ ...dotShader, uniforms }]}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

        {markers.map((marker, index) => (
          <mesh
            key={index}
            ref={(mesh) => {
              rings.current[index] = mesh;
            }}
            position={[marker.x, marker.y, 0.03]}
          >
            <ringGeometry args={[0.88, 1, 48]} />
            <meshBasicMaterial
              color={marker.hex}
              transparent
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function MapScene({ running, fallback }: Props) {
  return (
    <Canvas
      camera={{ position: [0, 0, 16], fov: 36, near: 0.1, far: 60 }}
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      fallback={fallback}
    >
      <Map />
    </Canvas>
  );
}
