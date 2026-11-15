"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import SceneDirector from "./SceneDirector";

export default function Scene3D() {
  const [mounted, setMounted] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    setMounted(true);
    // Quick WebGL support check
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setHasWebGL(false);
    } catch {
      setHasWebGL(false);
    }
  }, []);

  if (!mounted || !hasWebGL) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8.5], fov: 36 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ width: "100vw", height: "100vh" }}
      >
        <Suspense fallback={null}>
          {/* Ambient Studio Lighting (Warm Blush Softbox feel) */}
          <ambientLight intensity={0.65} color="#FFF9F6" />

          {/* Key Light (Studio Softbox) */}
          <directionalLight
            position={[5, 6, 6]}
            intensity={1.3}
            color="#FFF4EE"
          />

          {/* Rose Gold Rim Light (Creates luxury edge highlights) */}
          <directionalLight
            position={[-5, -2, -3]}
            intensity={0.9}
            color="#C8A49F"
          />

          {/* Fill Light */}
          <pointLight position={[0, -3, 3]} intensity={0.4} color="#F5E3DE" />

          {/* The Choreographed Props Scene */}
          <SceneDirector />

          {/* Soft Diffused Ground Contact Shadows */}
          <ContactShadows
            position={[0, -3.2, 0]}
            opacity={0.3}
            scale={12}
            blur={2.4}
            far={6}
            color="#2A0A0D"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
