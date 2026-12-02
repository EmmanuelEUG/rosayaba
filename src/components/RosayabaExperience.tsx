"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  prefersReducedMotion,
  usePrefersReducedMotion,
  useWebGLSupported,
} from "@/components/three/webglSupport";
import { RosayabaJourneyFallback } from "@/components/three/RosayabaJourneyFallback";
import { RosayabaNav } from "@/components/RosayabaNav";
import { HeroBrandSection } from "@/components/sections/HeroBrandSection";
import { IdentitySection } from "@/components/sections/IdentitySection";
import { ProductCraftSection } from "@/components/sections/ProductCraftSection";
import { HeritageGuayabaSection } from "@/components/sections/HeritageGuayabaSection";
import { LabelShowcaseSection } from "@/components/sections/LabelShowcaseSection";
import { FooterRosayaba } from "@/components/FooterRosayaba";
import { TextileDivider } from "@/components/ui/TextileDivider";
import {
  ScrollFrameCanvas,
  type ScrollBeat,
} from "@/components/ScrollFrameCanvas";

const RosayabaJourney3D = dynamic(
  () => import("@/components/three/RosayabaJourney3D"),
  {
    ssr: false,
    loading: () => <RosayabaJourneyFallback />,
  },
);

gsap.registerPlugin(ScrollTrigger);

const CRAFT_JOURNEY_BEATS: ScrollBeat[] = [
  {
    at: 0,
    eyebrow: "Viaje del campo al frasco · Meseta Comiteca",
    title: "De los altos de Comitán a nuestras manos",
    caption:
      "Cada lote comienza bajo el sol templado de la Región XV de Chiapas.",
  },
  {
    at: 0.38,
    eyebrow: "Cosecha manual · Psidium guajava",
    title: "Guayaba fresca seleccionada una a una",
    caption:
      "Pulpa rosada y aromática combinada con miel, mostaza, limón y chipotle.",
  },
  {
    at: 0.72,
    eyebrow: "Envasado artesanal · 40 ml",
    title: "Frasquitos de vidrio listos para tu mesa",
    caption:
      "Lotes frescos sellados con nuestra etiqueta NOM-051 de 2.5 cm.",
  },
];

export function RosayabaExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const webglReady = useWebGLSupported();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#FCF8EE] text-[#241C14]">
      {/* Persistent 3D Spline Journey World behind content */}
      {webglReady ? (
        <RosayabaJourney3D
          scrollProgressRef={scrollProgressRef}
          reducedMotion={reducedMotion}
        />
      ) : (
        <RosayabaJourneyFallback />
      )}

      <RosayabaNav />

      <main className="relative z-10">
        <HeroBrandSection />
        <TextileDivider variant="light" />
        <IdentitySection />
        <TextileDivider variant="warm" />
        <ProductCraftSection />
        <ScrollFrameCanvas
          id="viaje-artesanal"
          frameDir="/frames/elaboracion"
          frameCount={60}
          posterSrc="/frames/elaboracion/frame_001.webp"
          alt="Viaje visual frame por frame desde la Meseta Comiteca y guayabas frescas hasta los frascos de 40 ml de Rosayaba"
          beats={CRAFT_JOURNEY_BEATS}
          heightClass="h-[220svh]"
        />
        <HeritageGuayabaSection />
        <TextileDivider variant="warm" />
        <LabelShowcaseSection />
      </main>

      <FooterRosayaba />
    </div>
  );
}
