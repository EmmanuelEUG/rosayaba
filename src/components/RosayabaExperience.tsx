"use client";

import React from "react";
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
  return (
    <div
      data-testid="rosayaba-static-bg"
      className="paper-texture relative min-h-screen bg-[#FCF8EE] text-[#241C14]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 12% 8%, rgba(255, 249, 148, 0.42) 0%, transparent 42%), radial-gradient(circle at 88% 22%, rgba(255, 151, 129, 0.16) 0%, transparent 38%), radial-gradient(circle at 50% 78%, rgba(207, 213, 95, 0.14) 0%, transparent 48%), radial-gradient(rgba(147, 153, 71, 0.1) 1px, transparent 0)",
        backgroundSize: "100% 100%, 100% 100%, 100% 100%, 26px 26px",
      }}
    >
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
