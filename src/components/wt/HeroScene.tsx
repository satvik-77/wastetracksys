import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { usePrefersReducedMotion } from "./hooks";

export function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

/** Slowly rotating sphere of intersecting metallic thread arcs. */
function ThreadSphere({ reduced }: { reduced: boolean }) {
  const group = React.useRef<THREE.Group>(null);

  const lines = React.useMemo(() => {
    const arr: THREE.Line[] = [];
    const palette: [number, number, number, number] = [0xf0f0f0, 0xc4c4c4, 0x8f8f8f, 0x5f5f5f];
    for (let i = 0; i < 78; i++) {
      const axis = new THREE.Vector3().randomDirection();
      const u = new THREE.Vector3().randomDirection().cross(axis);
      if (u.lengthSq() < 1e-6) u.set(1, 0, 0);
      u.normalize();
      const v = new THREE.Vector3().crossVectors(axis, u);
      const radius = 1 + (Math.random() - 0.5) * 0.05;
      const start = Math.random() * Math.PI * 2;
      const span = Math.PI * (1.15 + Math.random() * 0.85);
      const pts: THREE.Vector3[] = [];
      const segs = 96;
      for (let s = 0; s <= segs; s++) {
        const a = start + (s / segs) * span;
        pts.push(
          new THREE.Vector3()
            .addScaledVector(u, Math.cos(a))
            .addScaledVector(v, Math.sin(a))
            .multiplyScalar(radius),
        );
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: palette[i % palette.length] ?? 0x8f8f8f,
        transparent: true,
        opacity: 0.12 + Math.random() * 0.32,
      });
      arr.push(new THREE.Line(geo, mat));
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (!group.current || reduced) return;
    group.current.rotation.y += Math.min(delta, 0.05) * 0.08;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.06;
  });

  return (
    <group ref={group}>
      {/* dark core occludes rear threads and creates depth */}
      <mesh>
        <sphereGeometry args={[0.965, 48, 48]} />
        <meshBasicMaterial color="#070707" />
      </mesh>
      {lines.map((l, i) => (
        <primitive object={l} key={i} />
      ))}
      {/* precision metallic accent rings */}
      <mesh rotation={[Math.PI / 2.4, 0.35, 0]}>
        <torusGeometry args={[1.17, 0.013, 12, 180]} />
        <meshStandardMaterial color="#d6d6d6" metalness={0.92} roughness={0.25} />
      </mesh>
      <mesh rotation={[Math.PI / 1.75, -0.5, 0.2]}>
        <torusGeometry args={[1.3, 0.008, 12, 180]} />
        <meshStandardMaterial color="#8a8a8a" metalness={0.92} roughness={0.32} />
      </mesh>
    </group>
  );
}

/** Radiating route lines with terminal waypoints. */
function Rays({ reduced }: { reduced: boolean }) {
  const group = React.useRef<THREE.Group>(null);

  const objects = React.useMemo(() => {
    const positions: number[] = [];
    const dotPositions: number[] = [];
    for (let i = 0; i < 120; i++) {
      const dir = new THREE.Vector3().randomDirection();
      dir.y *= 0.5;
      dir.normalize();
      const inner = 1.08 + Math.random() * 0.15;
      const outer = 2.5 + Math.random() * 1.6;
      const p1 = dir.clone().multiplyScalar(inner);
      const p2 = dir.clone().multiplyScalar(outer);
      positions.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
      dotPositions.push(p2.x, p2.y, p2.z);
    }
    const segGeo = new THREE.BufferGeometry();
    segGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    const segments = new THREE.LineSegments(
      segGeo,
      new THREE.LineBasicMaterial({ color: 0x9a9a9a, transparent: true, opacity: 0.26 }),
    );
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute("position", new THREE.Float32BufferAttribute(dotPositions, 3));
    const dots = new THREE.Points(
      dotGeo,
      new THREE.PointsMaterial({
        color: 0xe8e8e8,
        size: 0.022,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.85,
      }),
    );
    return { segments, dots };
  }, []);

  useFrame((_, delta) => {
    if (!group.current || reduced) return;
    group.current.rotation.y -= Math.min(delta, 0.05) * 0.02;
  });

  return (
    <group ref={group}>
      <primitive object={objects.segments} />
      <primitive object={objects.dots} />
    </group>
  );
}

/** Pointer-parallax rig wrapping the whole composition. */
function Rig({
  reduced,
  children,
}: {
  reduced: boolean;
  children: React.ReactNode;
}) {
  const group = React.useRef<THREE.Group>(null);
  const pointer = React.useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  useFrame(() => {
    const g = group.current;
    if (!g || reduced) return;
    g.rotation.y += (pointer.current.x * 0.12 - g.rotation.y) * 0.04;
    g.rotation.x += (pointer.current.y * 0.08 - g.rotation.x) * 0.04;
  });

  return <group ref={group}>{children}</group>;
}

export function HeroScene({ onReady }: { onReady?: () => void }) {
  const reduced = usePrefersReducedMotion();
  return (
    <Canvas
      camera={{ position: [0, 0, 3.6], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={() => onReady?.()}
      style={{ background: "transparent" }}
    >
      <fog attach="fog" args={["#050505", 4.2, 8.5]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 6]} intensity={1.5} />
      <pointLight position={[-5, -2, 2]} intensity={0.9} color="#bdbdbd" />
      <pointLight position={[3, -3, -2]} intensity={0.6} color="#8f8f8f" />
      <Rig reduced={reduced}>
        <ThreadSphere reduced={reduced} />
        <Rays reduced={reduced} />
      </Rig>
    </Canvas>
  );
}
