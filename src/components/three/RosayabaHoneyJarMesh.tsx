"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Sculpted 40ml ribbed honey-panal jar (modeled after embases.jpeg)
 * wrapped with the real 300 DPI Rosayaba NOM-051 label texture.
 */
export function RosayabaHoneyJarMesh({
  scale = 1,
  spin = true,
  reducedMotion = false,
}: {
  scale?: number;
  spin?: boolean;
  reducedMotion?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [labelTex, setLabelTex] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let mounted = true;
    let loadedTex: THREE.Texture | null = null;
    loader.load(
      "/brand/etiqueta-envolvente-40ml.png",
      (tex) => {
        if (!mounted) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        tex.wrapS = THREE.RepeatWrapping;
        tex.needsUpdate = true;
        loadedTex = tex;
        setLabelTex(tex);
      },
      undefined,
      () => {},
    );
    return () => {
      mounted = false;
      loadedTex?.dispose();
    };
  }, []);

  const { glassGeo, dressingGeo, lidGeo } = useMemo(() => {
    // Ribbed honey-jar silhouette matching the real 40ml jars in embases.jpeg
    const pts: THREE.Vector2[] = [];
    pts.push(new THREE.Vector2(0.0, -1.05));
    pts.push(new THREE.Vector2(0.68, -1.05));
    pts.push(new THREE.Vector2(0.76, -0.92));
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const y = -0.86 + t * 1.44;
      const bulge = Math.sin(t * Math.PI) * 0.16;
      const rib = Math.sin(t * Math.PI * 10) * 0.022;
      pts.push(new THREE.Vector2(0.76 + bulge + rib, y));
    }
    pts.push(new THREE.Vector2(0.72, 0.66));
    pts.push(new THREE.Vector2(0.66, 0.78));
    pts.push(new THREE.Vector2(0.66, 0.96));
    const gGeo = new THREE.LatheGeometry(pts, 44);

    // Inner velvety coral-amber guayaba-chipotle dressing
    const dPts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -0.96),
      new THREE.Vector2(0.66, -0.96),
      new THREE.Vector2(0.84, -0.2),
      new THREE.Vector2(0.82, 0.35),
      new THREE.Vector2(0.66, 0.56),
      new THREE.Vector2(0.0, 0.56),
    ];
    const dGeo = new THREE.LatheGeometry(dPts, 36);

    // White fluted plastic cap
    const lGeo = new THREE.CylinderGeometry(0.71, 0.72, 0.38, 40);
    return { glassGeo: gGeo, dressingGeo: dGeo, lidGeo: lGeo };
  }, []);

  useEffect(() => {
    return () => {
      glassGeo.dispose();
      dressingGeo.dispose();
      lidGeo.dispose();
    };
  }, [glassGeo, dressingGeo, lidGeo]);

  useFrame((state) => {
    if (!groupRef.current) return;
    if (spin && !reducedMotion) {
      const t = state.clock.getElapsedTime();
      groupRef.current.rotation.y = t * 0.42;
      groupRef.current.position.y = Math.sin(t * 1.2) * 0.08;
    }
  });

  return (
    <group ref={groupRef} scale={scale}>
      {/* Rich artisanal guava-chipotle dressing inside */}
      <mesh geometry={dressingGeo}>
        <meshStandardMaterial
          color="#D95742"
          roughness={0.32}
          metalness={0.05}
        />
      </mesh>

      {/* Ribbed clear glass 40ml honey jar */}
      <mesh geometry={glassGeo}>
        <meshPhysicalMaterial
          color="#FFFDF7"
          roughness={0.1}
          metalness={0.04}
          transmission={0.72}
          thickness={0.35}
          transparent
          opacity={0.48}
        />
      </mesh>

      {/* Real wrapped Rosayaba 2.5cm NOM-051 belly label */}
      <mesh position={[0, -0.14, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <cylinderGeometry args={[0.935, 0.935, 0.92, 48, 1, true]} />
        {labelTex ? (
          <meshStandardMaterial
            map={labelTex}
            roughness={0.55}
            metalness={0.02}
            side={THREE.DoubleSide}
          />
        ) : (
          <meshStandardMaterial
            color="#FCF8EE"
            roughness={0.6}
            side={THREE.DoubleSide}
          />
        )}
      </mesh>

      {/* White fluted screw cap matching embases.jpeg */}
      <mesh geometry={lidGeo} position={[0, 1.02, 0]}>
        <meshStandardMaterial color="#FAF7F0" roughness={0.38} metalness={0.02} />
      </mesh>
      {/* Subtle golden tamper ring */}
      <mesh position={[0, 0.81, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.7, 0.022, 12, 36]} />
        <meshStandardMaterial color="#FFE04A" roughness={0.35} metalness={0.25} />
      </mesh>
    </group>
  );
}
