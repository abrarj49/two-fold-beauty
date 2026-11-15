"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import Lipstick from "./Lipstick";
import NailPolish from "./NailPolish";
import PearlsAndPetals from "./PearlsAndPetals";

export default function SceneDirector() {
  const containerRef = useRef<THREE.Group>(null);
  const scrollExitRef = useRef(0);

  // Mouse Parallax + Scroll Reaction
  useFrame((state) => {
    if (!containerRef.current) return;

    // 1. Calculate Scroll Reaction (glides away when scrolling past hero)
    const scrollY = typeof window !== "undefined" ? window.scrollY : 0;
    const targetExit = Math.min(scrollY / 500, 1);
    scrollExitRef.current = THREE.MathUtils.lerp(
      scrollExitRef.current,
      targetExit,
      0.08
    );

    // 2. Pointer Parallax coordinates [-1, 1]
    const targetX = state.pointer.x * 0.25;
    const targetY = state.pointer.y * 0.2;

    // 3. Smooth Damping with Scroll Lift
    containerRef.current.rotation.y = THREE.MathUtils.lerp(
      containerRef.current.rotation.y,
      targetX * 0.15,
      0.05
    );
    containerRef.current.rotation.x = THREE.MathUtils.lerp(
      containerRef.current.rotation.x,
      -targetY * 0.1 + scrollExitRef.current * 0.2,
      0.05
    );

    // Glide up and away as user scrolls away from hero
    containerRef.current.position.x = THREE.MathUtils.lerp(
      containerRef.current.position.x,
      targetX * 0.25,
      0.05
    );
    containerRef.current.position.y = THREE.MathUtils.lerp(
      containerRef.current.position.y,
      targetY * 0.15 + scrollExitRef.current * 4.5,
      0.08
    );

    // Subtle scale down when scrolled away
    const currentScale = Math.max(0.001, 1 - scrollExitRef.current * 0.6);
    containerRef.current.scale.set(currentScale, currentScale, currentScale);
  });

  return (
    <group ref={containerRef}>
      {/* ─── 1. Atelier Lipstick Prop (Top-Right Framing the Arch) ─── */}
      <Float
        speed={1.4}
        rotationIntensity={0.3}
        floatIntensity={0.4}
        floatingRange={[-0.06, 0.06]}
      >
        <Lipstick
          position={[3.8, 1.2, 0.2]}
          rotation={[0.25, -0.4, 0.2]}
          scale={0.42}
        />
      </Float>

      {/* ─── 2. Atelier Nail Polish Bottle (Center Gap, NEVER Over Text) ─── */}
      <Float
        speed={1.2}
        rotationIntensity={0.25}
        floatIntensity={0.35}
        floatingRange={[-0.05, 0.05]}
      >
        <NailPolish
          position={[0.3, -0.85, 0.1]}
          rotation={[-0.1, 0.35, -0.08]}
          scale={0.38}
        />
      </Float>

      {/* ─── 3. Micro-Pearls & Petals in Safe Negative Space ─── */}
      <PearlsAndPetals />
    </group>
  );
}
