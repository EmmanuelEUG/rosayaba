"use client";

import React, { Component, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { RosayabaHoneyJarMesh } from "@/components/three/RosayabaHoneyJarMesh";
import { JarShowcaseFallback } from "@/components/three/JarShowcaseFallback";

class JarErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export default function JarShowcase3D({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) return <JarShowcaseFallback />;

  return (
    <JarErrorBoundary fallback={<JarShowcaseFallback />}>
      <div className="relative h-full w-full cursor-grab active:cursor-grabbing">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.35, 4.1], fov: 38 }}
          gl={{ antialias: true, alpha: true }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              setContextLost(true);
            });
          }}
        >
          <ambientLight intensity={1.0} color="#FFFDF4" />
          <directionalLight position={[5, 6, 6]} intensity={1.7} color="#FFF3C4" />
          <pointLight position={[-4, 1, 3]} intensity={1.0} color="#FF9781" />
          <pointLight position={[3, -2, -4]} intensity={0.9} color="#FFE04A" />
          <RosayabaHoneyJarMesh scale={1.15} spin={false} reducedMotion={reducedMotion} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={!reducedMotion}
            autoRotateSpeed={1.6}
          />
        </Canvas>
        <span className="pointer-events-none font-mono-code absolute right-3 bottom-3 rounded-full border border-[#FFF994]/30 bg-[#241C14]/82 px-3 py-1 text-[10px] text-[#FFF994] backdrop-blur-md">
          Frasco 40 ml · Arrastra para girar 360°
        </span>
      </div>
    </JarErrorBoundary>
  );
}
