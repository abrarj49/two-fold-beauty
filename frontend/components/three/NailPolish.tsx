"use client";

import { useRef } from "react";
import * as THREE from "three";

interface Props {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}

export default function NailPolish({
  position = [-3.4, -0.6, -1],
  rotation = [0, 0.5, -0.2],
  scale = 1.0,
}: Props) {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {/* 1. Outer Heavy Glass Bottle Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.9, 1.1, 0.9]} />
        <meshPhysicalMaterial
          color="#FFF9F6"
          transmission={0.88}
          opacity={1}
          transparent={true}
          roughness={0.08}
          ior={1.52}
          thickness={0.6}
          clearcoat={1.0}
        />
      </mesh>

      {/* 2. Inner Wine Nail Polish Liquid Core */}
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[0.72, 0.82, 0.72]} />
        <meshPhysicalMaterial
          color="#4D0E13"
          roughness={0.2}
          clearcoat={0.8}
        />
      </mesh>

      {/* 3. Bottle Neck Collar */}
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.22, 32]} />
        <meshStandardMaterial
          color="#C8A49F"
          metalness={0.9}
          roughness={0.25}
        />
      </mesh>

      {/* 4. Elegant Cylindrical Cap (Matte Wine / Rose-Gold) */}
      <mesh position={[0, 1.25, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 1.0, 32]} />
        <meshPhysicalMaterial
          color="#2A0A0D"
          roughness={0.15}
          clearcoat={0.9}
        />
      </mesh>
    </group>
  );
}
