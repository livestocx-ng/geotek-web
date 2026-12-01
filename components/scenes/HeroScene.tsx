"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { dotShader, pointScale, rgb } from "./dots";
import { heightAt, heroCamera, palette, terrain, waterPoints } from "./terrain";

export type SceneTarget = { x: number; y: number };

type Props = {
  /** Keeps the render loop running. False pauses it. */
  running: boolean;
  /** Index of the water point whose report is on the card. */
  active: number;
  /** Where the signal lines end, in normalised device coordinates. */
  target: SceneTarget | null;
  fallback: React.ReactNode;
};

const SEGMENTS = 44;
const NODE_COUNT = waterPoints.length;
const TARGET_DISTANCE = 8;
const fallbackTarget: SceneTarget = { x: 0.45, y: 0.3 };

const nodes = waterPoints.map((point) => ({
  position: new THREE.Vector3(point.x, heightAt(point.x, point.z) + 0.06, point.z),
  colour: rgb(point.tone === "alert" ? palette.amber : palette.aqua),
  hex: point.tone === "alert" ? palette.amber : palette.aqua,
}));

const terrainShader = {
  vertexShader: /* glsl */ `
    uniform float uTime;
    uniform float uScale;
    uniform vec2 uNodes[${NODE_COUNT}];
    varying float vFade;
    varying float vHeight;
    varying float vRipple;
    void main() {
      vec3 p = position;
      p.y += sin(uTime * 0.55 + p.x * 0.7 + p.z * 0.5) * 0.05;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_Position = projectionMatrix * mv;
      float dist = -mv.z;
      gl_PointSize = max(0.05 * uScale / dist, 1.2);
      vFade = smoothstep(21.0, 7.0, dist) * smoothstep(0.5, 3.0, dist);
      vHeight = position.y;

      float ripple = 0.0;
      for (int i = 0; i < ${NODE_COUNT}; i++) {
        float d = distance(position.xz, uNodes[i]);
        float radius = mod(uTime * 0.9 + float(i) * 1.37, 6.0);
        float ring = smoothstep(0.22, 0.0, abs(d - radius));
        ripple += ring * (1.0 - radius / 6.0);
      }
      vRipple = clamp(ripple, 0.0, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform vec3 uLow;
    uniform vec3 uHigh;
    uniform vec3 uSignal;
    varying float vFade;
    varying float vHeight;
    varying float vRipple;
    void main() {
      float d = length(gl_PointCoord - 0.5);
      float alpha = smoothstep(0.5, 0.15, d);
      vec3 colour = mix(uLow, uHigh, smoothstep(-0.7, 0.9, vHeight));
      colour = mix(colour, uSignal, vRipple * 0.85);
      gl_FragColor = vec4(colour, alpha * vFade * (0.5 + vRipple * 0.5));
    }
  `,
};

function Terrain() {
  const material = useRef<THREE.ShaderMaterial>(null);

  const positions = useMemo(() => {
    const { width, near, far, cols, rows } = terrain;
    const array = new Float32Array(cols * rows * 3);
    let offset = 0;
    for (let row = 0; row < rows; row++) {
      const z = far + ((near - far) * row) / (rows - 1);
      for (let col = 0; col < cols; col++) {
        const x = -width / 2 + (width * col) / (cols - 1);
        array[offset++] = x;
        array[offset++] = heightAt(x, z);
        array[offset++] = z;
      }
    }
    return array;
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScale: { value: 1 },
      uNodes: { value: waterPoints.map((point) => new THREE.Vector2(point.x, point.z)) },
      uLow: { value: new THREE.Color("#1451a8") },
      uHigh: { value: new THREE.Color("#8fc4ff") },
      uSignal: { value: new THREE.Color(palette.aqua) },
    }),
    [],
  );

  useFrame((state) => {
    const shader = material.current;
    if (!shader) return;
    shader.uniforms.uTime.value = state.clock.elapsedTime;
    shader.uniforms.uScale.value = pointScale(state.camera, state.size.height, state.viewport.dpr);
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        args={[{ ...terrainShader, uniforms }]}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Rings() {
  const rings = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    rings.current.forEach((ring, index) => {
      if (!ring) return;
      const phase = (time * 0.45 + index * 0.31) % 1;
      const scale = 0.15 + phase * 0.75;
      ring.scale.set(scale, scale, scale);
      (ring.material as THREE.MeshBasicMaterial).opacity = (1 - phase) * 0.55;
    });
  });

  return (
    <>
      {nodes.map((node, index) => (
        <mesh
          key={index}
          ref={(mesh) => {
            rings.current[index] = mesh;
          }}
          position={node.position}
          rotation-x={-Math.PI / 2}
        >
          <ringGeometry args={[0.9, 1, 56]} />
          <meshBasicMaterial
            color={node.hex}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </>
  );
}

function Signals({ active, target }: Pick<Props, "active" | "target">) {
  const lines = useRef<THREE.BufferGeometry>(null);
  const dots = useRef<THREE.BufferGeometry>(null);
  const dotMaterial = useRef<THREE.ShaderMaterial>(null);
  const levels = useRef<number[]>(nodes.map(() => 0.2));

  const buffers = useMemo(() => {
    const vertexCount = NODE_COUNT * SEGMENTS * 2;
    const dotCount = NODE_COUNT * 2;
    const dotSizes = new Float32Array(dotCount);
    const dotColours = new Float32Array(dotCount * 3);
    nodes.forEach((node, index) => {
      dotSizes[index] = 0.2;
      dotSizes[NODE_COUNT + index] = 0.13;
      dotColours.set(node.colour, index * 3);
      dotColours.set(node.colour, (NODE_COUNT + index) * 3);
    });
    return {
      linePositions: new Float32Array(vertexCount * 3),
      lineColours: new Float32Array(vertexCount * 3),
      dotPositions: new Float32Array(dotCount * 3),
      dotSizes,
      dotColours,
    };
  }, []);

  const scratch = useMemo(
    () => ({
      end: new THREE.Vector3(),
      control: new THREE.Vector3(),
      a: new THREE.Vector3(),
      b: new THREE.Vector3(),
    }),
    [],
  );

  const dotUniforms = useMemo(() => ({ uScale: { value: 1 } }), []);

  useFrame((state, delta) => {
    const lineGeometry = lines.current;
    const dotGeometry = dots.current;
    if (!lineGeometry || !dotGeometry) return;

    const { camera, clock } = state;
    const aim = target ?? fallbackTarget;
    const { end, control, a, b } = scratch;

    end
      .set(aim.x, aim.y, 0.5)
      .unproject(camera)
      .sub(camera.position)
      .normalize()
      .multiplyScalar(TARGET_DISTANCE)
      .add(camera.position);

    const position = lineGeometry.attributes.position as THREE.BufferAttribute;
    const colour = lineGeometry.attributes.color as THREE.BufferAttribute;
    const dotPosition = dotGeometry.attributes.position as THREE.BufferAttribute;
    const ease = 1 - Math.exp(-delta * 5);

    const bezier = (out: THREE.Vector3, start: THREE.Vector3, t: number) => {
      const u = 1 - t;
      out.set(
        u * u * start.x + 2 * u * t * control.x + t * t * end.x,
        u * u * start.y + 2 * u * t * control.y + t * t * end.y,
        u * u * start.z + 2 * u * t * control.z + t * t * end.z,
      );
    };

    nodes.forEach((node, index) => {
      const start = node.position;
      const level = levels.current[index];
      const next = level + ((index === active ? 1 : 0.16) - level) * ease;
      levels.current[index] = next;

      control.set(
        start.x + (end.x - start.x) * 0.12,
        start.y + Math.abs(end.y - start.y) * 0.95,
        start.z + (end.z - start.z) * 0.12,
      );

      const [r, g, bl] = node.colour;
      for (let segment = 0; segment < SEGMENTS; segment++) {
        const vertex = (index * SEGMENTS + segment) * 2;
        const t0 = segment / SEGMENTS;
        const t1 = (segment + 1) / SEGMENTS;
        bezier(a, start, t0);
        bezier(b, start, t1);
        position.setXYZ(vertex, a.x, a.y, a.z);
        position.setXYZ(vertex + 1, b.x, b.y, b.z);
        // Lines are brightest at the water point and fade towards the card.
        const fade0 = next * (1 - t0 * 0.55);
        const fade1 = next * (1 - t1 * 0.55);
        colour.setXYZ(vertex, r * fade0, g * fade0, bl * fade0);
        colour.setXYZ(vertex + 1, r * fade1, g * fade1, bl * fade1);
      }

      dotPosition.setXYZ(index, start.x, start.y, start.z);
      const speed = index === active ? 0.42 : 0.2;
      const travel = (clock.elapsedTime * speed + index * 0.23) % 1;
      bezier(a, start, travel);
      dotPosition.setXYZ(NODE_COUNT + index, a.x, a.y, a.z);
    });

    position.needsUpdate = true;
    colour.needsUpdate = true;
    dotPosition.needsUpdate = true;

    if (dotMaterial.current) {
      dotMaterial.current.uniforms.uScale.value = pointScale(
        camera,
        state.size.height,
        state.viewport.dpr,
      );
    }
  });

  return (
    <>
      <lineSegments frustumCulled={false}>
        <bufferGeometry ref={lines}>
          <bufferAttribute attach="attributes-position" args={[buffers.linePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[buffers.lineColours, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      <points frustumCulled={false}>
        <bufferGeometry ref={dots}>
          <bufferAttribute attach="attributes-position" args={[buffers.dotPositions, 3]} />
          <bufferAttribute attach="attributes-aColor" args={[buffers.dotColours, 3]} />
          <bufferAttribute attach="attributes-aSize" args={[buffers.dotSizes, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={dotMaterial}
          args={[{ ...dotShader, uniforms: dotUniforms }]}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}

function Drift() {
  useFrame((state) => {
    const time = state.clock.elapsedTime;
    const [x, y, z] = heroCamera.position;
    state.camera.position.set(x + Math.sin(time * 0.11) * 0.55, y + Math.sin(time * 0.17) * 0.12, z);
    state.camera.lookAt(...heroCamera.target);

    // On tall, narrow screens widen the view so the terrain does not crop to a few dots.
    const camera = state.camera as THREE.PerspectiveCamera;
    const aspect = state.size.width / state.size.height;
    const fov = THREE.MathUtils.clamp(
      THREE.MathUtils.radToDeg(2 * Math.atan(0.36 / aspect)),
      heroCamera.fov,
      62,
    );
    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  });
  return null;
}

export default function HeroScene({ running, active, target, fallback }: Props) {
  return (
    <Canvas
      camera={{ position: heroCamera.position, fov: heroCamera.fov, near: 0.1, far: 60 }}
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      fallback={fallback}
    >
      <Drift />
      <Terrain />
      <Rings />
      <Signals active={active} target={target} />
    </Canvas>
  );
}
