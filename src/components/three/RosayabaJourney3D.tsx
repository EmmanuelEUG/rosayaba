"use client";

import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RosayabaJourneyFallback } from "@/components/three/RosayabaJourneyFallback";

interface RosayabaJourney3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

class SceneErrorBoundary extends Component<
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

/**
 * Shared sculpted 40ml ribbed honey-panal jar (modeled after embases.jpeg)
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
        setLabelTex(tex);
      },
      undefined,
      () => {},
    );
    return () => {
      mounted = false;
    };
  }, []);

  const { glassGeo, dressingGeo, lidGeo } = useMemo(() => {
    // Ribbed honey-jar silhouette matching the real 40ml jars in embases.jpeg
    const pts: THREE.Vector2[] = [];
    pts.push(new THREE.Vector2(0.0, -1.05));
    pts.push(new THREE.Vector2(0.68, -1.05));
    pts.push(new THREE.Vector2(0.76, -0.92));
    // Gentle horizontal honey-panal ribs along the belly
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

function OrganicGuavaOrnament({
  position,
  scale = 0.45,
  phase = 0,
  reducedMotion,
}: {
  position: [number, number, number];
  scale?: number;
  phase?: number;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  const geo = useMemo(() => {
    const g = new THREE.SphereGeometry(0.85, 24, 20);
    const pos = g.attributes.position;
    const cols = new Float32Array(pos.count * 3);
    const c1 = new THREE.Color("#CFD55F");
    const c2 = new THREE.Color("#FFE04A");
    const c3 = new THREE.Color("#FF9781");
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const yn = y / 0.85;
      const taper = yn > 0 ? 1 - yn * 0.14 : 1 + yn * 0.04;
      pos.setXYZ(i, x * taper, y * 1.08, z * taper);
      tmp.copy(c1).lerp(c2, (yn + 1) * 0.5);
      if (x > 0.15) tmp.lerp(c3, Math.min(0.45, (x - 0.15) * 0.5));
      cols[i * 3] = tmp.r;
      cols[i * 3 + 1] = tmp.g;
      cols[i * 3 + 2] = tmp.b;
    }
    g.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    g.computeVertexNormals();
    return g;
  }, []);

  useFrame((state) => {
    if (!ref.current || reducedMotion) return;
    const t = state.clock.getElapsedTime() + phase;
    ref.current.rotation.y = t * 0.35;
    ref.current.rotation.z = Math.sin(t * 0.6) * 0.18;
    ref.current.position.y = position[1] + Math.sin(t * 0.9) * 0.22;
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh geometry={geo}>
        <meshStandardMaterial vertexColors roughness={0.45} metalness={0.04} />
      </mesh>
      <mesh position={[0, 0.96, 0]}>
        <cylinderGeometry args={[0.04, 0.055, 0.28, 8]} />
        <meshStandardMaterial color="#6D5037" roughness={0.85} />
      </mesh>
    </group>
  );
}

function JourneyWorld({
  scrollProgressRef,
  reducedMotion,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const beadRef = useRef<THREE.Mesh>(null);
  const heroJarHolderRef = useRef<THREE.Group>(null);
  const smoothScrollRef = useRef(0);

  // Sculpted 3D heritage navigation spline winding gently down through the 5 chapters
  const { pathCurve, mainTubeGeo, oliveThreadGeo, waypointCoords, pollenGeo } =
    useMemo(() => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(2.1, 1.4, 0.4), // 01 Hero / Origen
        new THREE.Vector3(-2.4, -4.2, -4.5), // 02 Misión y Visión
        new THREE.Vector3(2.8, -9.8, -9.8), // 03 El Aderezo (5 Ingredientes)
        new THREE.Vector3(-2.6, -15.4, -15.2), // 04 Rosario Castellanos & Guayaba
        new THREE.Vector3(1.8, -21.0, -20.5), // 05 Etiqueta y Frasco 40ml
      ]);

      const tube = new THREE.TubeGeometry(curve, 140, 0.085, 12, false);

      // Companion traditional olive-green woven thread twisting subtly beside the golden path
      const threadPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 120; i++) {
        const u = i / 120;
        const p = curve.getPointAt(u);
        const angle = u * Math.PI * 10;
        threadPts.push(
          new THREE.Vector3(
            p.x + Math.cos(angle) * 0.24,
            p.y + Math.sin(angle) * 0.14,
            p.z + Math.sin(angle) * 0.24,
          ),
        );
      }
      const threadCurve = new THREE.CatmullRomCurve3(threadPts);
      const threadTube = new THREE.TubeGeometry(threadCurve, 120, 0.032, 8, false);

      const waypoints = [0.02, 0.25, 0.5, 0.74, 0.96].map((u) =>
        curve.getPointAt(u),
      );

      // Warm golden pollen / sunlit dust drifting along the path
      const count = 130;
      const pPos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const u = (i / count) * 0.98;
        const base = curve.getPointAt(u);
        const spreadAngle = i * 2.39996;
        const r = 1.6 + (i % 7) * 0.75;
        pPos[i * 3] = base.x + Math.cos(spreadAngle) * r;
        pPos[i * 3 + 1] = base.y + Math.sin(spreadAngle * 1.4) * 1.8;
        pPos[i * 3 + 2] = base.z + Math.sin(spreadAngle) * r;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));

      return {
        pathCurve: curve,
        mainTubeGeo: tube,
        oliveThreadGeo: threadTube,
        waypointCoords: waypoints,
        pollenGeo: pGeo,
      };
    }, []);

  useFrame((state) => {
    const targetP = Math.min(0.99, Math.max(0, scrollProgressRef.current));
    smoothScrollRef.current = THREE.MathUtils.lerp(
      smoothScrollRef.current,
      targetP,
      reducedMotion ? 1 : 0.075,
    );
    const u = smoothScrollRef.current;

    // Camera rides smoothly alongside the 3D navigation spline
    const pointOnPath = pathCurve.getPointAt(u);
    const lookTarget = pathCurve.getPointAt(Math.min(0.995, u + 0.06));
    const px = reducedMotion ? 0 : state.pointer.x * 0.65;
    const py = reducedMotion ? 0 : state.pointer.y * 0.35;

    const camX = pointOnPath.x * 0.35 + px;
    const camY = pointOnPath.y + 0.55 + py;
    const camZ = pointOnPath.z + 6.4;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, camX, 0.09);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, camY, 0.09);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, camZ, 0.09);
    state.camera.lookAt(
      lookTarget.x * 0.45,
      lookTarget.y - 0.15,
      lookTarget.z - 1.2,
    );

    // Move luminous coral-gold progress traveler along the 3D spline
    if (beadRef.current) {
      beadRef.current.position.copy(pointOnPath);
    }

    // Gently float the Hero 40ml Jar near Stop 0
    if (heroJarHolderRef.current && !reducedMotion) {
      heroJarHolderRef.current.rotation.z =
        Math.sin(state.clock.getElapsedTime() * 0.7) * 0.06;
    }
  });

  return (
    <>
      {/* Main golden solar 3D spline navigation line */}
      <mesh geometry={mainTubeGeo}>
        <meshStandardMaterial
          color="#FFE04A"
          emissive="#D99B1E"
          emissiveIntensity={0.22}
          roughness={0.35}
          metalness={0.28}
        />
      </mesh>

      {/* Companion traditional olive-green woven thread */}
      <mesh geometry={oliveThreadGeo}>
        <meshStandardMaterial color="#939947" roughness={0.55} metalness={0.08} />
      </mesh>

      {/* Active Scroll Progress Bead gliding along the 3D line */}
      <mesh ref={beadRef}>
        <sphereGeometry args={[0.2, 24, 24]} />
        <meshStandardMaterial
          color="#E95543"
          emissive="#E95543"
          emissiveIntensity={0.4}
          roughness={0.25}
        />
      </mesh>

      {/* 5 Waypoint Rings marking each chapter along the 3D spline */}
      {waypointCoords.map((pt, idx) => (
        <group key={idx} position={[pt.x, pt.y, pt.z]}>
          <mesh rotation={[Math.PI / 3, idx * 0.6, 0]}>
            <torusGeometry args={[0.42, 0.035, 14, 36]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#E95543" : "#939947"}
              roughness={0.4}
              metalness={0.18}
            />
          </mesh>
        </group>
      ))}

      {/* Stop 0 (Hero): Real 3D 40ml Honey Jar with Rosayaba NOM-051 Label */}
      <group ref={heroJarHolderRef} position={[2.25, 0.65, -0.3]} rotation={[0.1, -0.35, -0.08]}>
        <RosayabaHoneyJarMesh scale={1.18} spin reducedMotion={reducedMotion} />
      </group>

      {/* Sculptural Guavas & Ingredient Orbs flanking the 3D journey */}
      <OrganicGuavaOrnament
        position={[-2.9, -3.4, -4.1]}
        scale={0.72}
        phase={0.5}
        reducedMotion={reducedMotion}
      />
      <OrganicGuavaOrnament
        position={[3.1, -9.2, -9.2]}
        scale={0.65}
        phase={1.8}
        reducedMotion={reducedMotion}
      />
      <OrganicGuavaOrnament
        position={[-2.9, -14.8, -14.8]}
        scale={0.78}
        phase={3.1}
        reducedMotion={reducedMotion}
      />

      {/* Ingredient flavor orbs orbiting Stop 2 (El Aderezo) */}
      {[
        { pos: [1.6, -8.5, -8.5] as [number, number, number], col: "#FFE04A", r: 0.28 },
        { pos: [3.6, -10.5, -10.2] as [number, number, number], col: "#E95543", r: 0.24 },
        { pos: [2.2, -11.0, -10.8] as [number, number, number], col: "#CFD55F", r: 0.22 },
        { pos: [3.8, -8.6, -9.6] as [number, number, number], col: "#FF9781", r: 0.25 },
      ].map((orb, i) => (
        <mesh key={i} position={orb.pos}>
          <sphereGeometry args={[orb.r, 20, 20]} />
          <meshStandardMaterial color={orb.col} roughness={0.32} metalness={0.08} />
        </mesh>
      ))}

      {/* Stop 4 (Finale): Second 3D 40ml Jar greeting the user near the Label Studio */}
      <group position={[2.1, -20.8, -20.2]} rotation={[0.08, 0.3, 0.06]}>
        <RosayabaHoneyJarMesh scale={1.08} spin reducedMotion={reducedMotion} />
      </group>

      {/* Warm golden orchard sunlight motes */}
      <points geometry={pollenGeo}>
        <pointsMaterial
          color="#D99B1E"
          size={0.095}
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>
    </>
  );
}

export default function RosayabaJourney3D({
  scrollProgressRef,
  reducedMotion,
}: RosayabaJourney3DProps) {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) return <RosayabaJourneyFallback />;

  return (
    <SceneErrorBoundary fallback={<RosayabaJourneyFallback />}>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0.8, 1.6, 6.8], fov: 44, near: 0.1, far: 45 }}
          gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              setContextLost(true);
            });
          }}
        >
          <fog attach="fog" args={["#FCF8EE", 8, 22]} />
          <ambientLight intensity={0.95} color="#FFFDF2" />
          <directionalLight position={[6, 9, 7]} intensity={1.65} color="#FFF4CC" />
          <pointLight position={[-5, 2, 4]} intensity={1.1} color="#FF9781" />
          <pointLight position={[4, -8, -6]} intensity={1.2} color="#FFE04A" />
          <pointLight position={[-4, -15, -14]} intensity={1.1} color="#CFD55F" />
          <JourneyWorld
            scrollProgressRef={scrollProgressRef}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
