"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export default function PearlsAndPetals() {
  const groupRef = useRef<THREE.Group>(null);

  // Micro-pearls in strictly negative space (never over typography)
  const pearls = useMemo(() => {
    return [
      { pos: [3.9, 1.8, 0.2] as [number, number, number], size: 0.045 },
      { pos: [3.5, 0.4, 0.1] as [number, number, number], size: 0.038 },
      { pos: [0.5, 0.6, -0.1] as [number, number, number], size: 0.042 },
      { pos: [0.8, -1.6, 0.1] as [number, number, number], size: 0.048 },
      { pos: [-3.4, -2.3, 0.1] as [number, number, number], size: 0.04 },
      { pos: [-2.6, -2.4, 0.1] as [number, number, number], size: 0.038 },
    ];
  }, []);

  // Soft translucent rose petals in ambient peripheral float
  const petals = useMemo(() => {
    return [
      {
        pos: [3.7, 0.8, -0.2] as [number, number, number],
        rot: [0.4, 0.6, 0.2] as [number, number, number],
        scale: 0.11,
      },
      {
        pos: [0.2, -1.8, -0.2] as [number, number, number],
        rot: [0.8, -0.3, 0.5] as [number, number, number],
        scale: 0.1,
      },
    ];
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.position.y = Math.sin(t * 0.5) * 0.04;
    groupRef.current.rotation.y = Math.sin(t * 0.2) * 0.02;
  });

  return (
    <group ref={groupRef}>
      {/* ─── Delicate Iridescent Pearls ─── */}
      {pearls.map((p, idx) => (
        <mesh key={`pearl-${idx}`} position={p.pos}>
          <sphereGeometry args={[p.size, 24, 24]} />
          <meshPhysicalMaterial
            color="#FFFDF9"
            roughness={0.12}
            metalness={0.1}
            clearcoat={1.0}
            clearcoatRoughness={0.06}
            reflectivity={0.95}
          />
        </mesh>
      ))}

      {/* ─── Soft Translucent Rose Petals ─── */}
      {petals.map((petal, idx) => (
        <mesh
          key={`petal-${idx}`}
          position={petal.pos}
          rotation={petal.rot}
          scale={petal.scale}
        >
          <sphereGeometry args={[0.5, 16, 8]} />
          <meshPhysicalMaterial
            color="#DABEB9"
            roughness={0.4}
            transmission={0.45}
            transparent={true}
            opacity={0.75}
            clearcoat={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}
