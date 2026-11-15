"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

interface Props {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}

export default function Lipstick({
  position = [3.2, 0.4, 0],
  rotation = [0.2, -0.6, 0.3],
  scale = 1.1,
}: Props) {
  const groupRef = useRef<THREE.Group>(null);

  // Procedural Lathe curve for luxury lipstick bullet tip with diagonal bevel
  const bulletPoints = useMemo(() => {
    return [
      [0, 0],
      [0.28, 0],
      [0.28, 0.85],
      [0.24, 1.2],
      [0.12, 1.42],
      [0, 1.48],
    ].map(([x, y]) => new THREE.Vector2(x, y));
  }, []);

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {/* 1. Bullet tip (Rich Wine Lacquer with high clearcoat sheen) */}
      <mesh position={[0, 0.55, 0]}>
        <latheGeometry args={[bulletPoints, 48]} />
        <meshPhysicalMaterial
          color="#6B1219"
          roughness={0.16}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          reflectivity={0.9}
        />
      </mesh>

      {/* 2. Inner Rose-Gold Metal Ferrule Sleeve */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.7, 48]} />
        <meshStandardMaterial
          color="#DABEB9"
          metalness={0.95}
          roughness={0.22}
        />
      </mesh>

      {/* 3. Outer Lacquer Case Tube (Deep Burgundy / Wine Atelier Casing) */}
      <mesh position={[0, -0.55, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.9, 48]} />
        <meshPhysicalMaterial
          color="#2B0709"
          roughness={0.12}
          clearcoat={1.0}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* 4. Rose-Gold Ring Accent Band */}
      <mesh position={[0, -0.08, 0]}>
        <cylinderGeometry args={[0.365, 0.365, 0.08, 48]} />
        <meshStandardMaterial
          color="#C8A49F"
          metalness={1.0}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}
