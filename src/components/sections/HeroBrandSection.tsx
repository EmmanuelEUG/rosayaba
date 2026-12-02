"use client";

import React from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { BRAND_INFO, REGION_15_URL } from "@/data/rosayaba";

export function HeroBrandSection() {
  return (
    <section
      id="inicio"
      className="relative z-10 flex min-h-[100svh] items-center pt-24 pb-16 sm:pt-28"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left Editorial Identity Column (leaves clear stage on right for the live 3D 40ml Jar!) */}
        <div className="rounded-3xl border border-[#939947]/25 bg-[#FCF8EE]/84 p-6 shadow-[0_24px_70px_rgba(36,28,20,0.08)] backdrop-blur-md sm:p-9 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF994] px-3.5 py-1 font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#241C14] ring-1 ring-[#FFE04A]">
              <Sparkles className="h-3.5 w-3.5 text-[#E95543]" />
              Comitán de Domínguez · Chiapas
            </span>
            <span className="font-mono-code text-[11px] font-semibold text-[#666B2B]">
              Frasco artesanal · {BRAND_INFO.jarVolumeMl} ml
            </span>
          </div>

          <div className="mt-6 flex items-center gap-5">
            <div className="relative h-20 w-20 shrink-0 rounded-full border-2 border-[#FFE04A] bg-[#FFFDF6] p-1.5 shadow-md sm:h-24 sm:w-24">
              <Image
                src="/brand/rosayaba-isotipo.webp"
                alt="Isotipo oficial Rosayaba: guayabas y flores chiapanecas"
                fill
                priority
                sizes="96px"
                className="object-contain p-1"
              />
            </div>

            <div>
              <h1 className="font-display text-5xl leading-[0.92] font-bold tracking-tight text-[#D93E30] sm:text-7xl">
                {BRAND_INFO.name}
              </h1>
              <p className="font-display mt-1 text-xl font-semibold italic text-[#939947] sm:text-2xl">
                {BRAND_INFO.tagline}
              </p>
            </div>
          </div>

          <p className="mt-5 inline-block rounded-full bg-[#241C14] px-4 py-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFF994]">
            {BRAND_INFO.productName}
          </p>

          <p className="mt-5 text-base leading-relaxed text-[#3B3024] sm:text-lg">
            {BRAND_INFO.heroLead}
          </p>

          <p className="mt-3 text-xs leading-relaxed text-[#666B2B]">
            {BRAND_INFO.etymology}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#identidad"
              className="group inline-flex items-center gap-2 rounded-full bg-[#E95543] px-6 py-3.5 text-sm font-semibold text-[#FCF8EE] shadow-[0_12px_28px_rgba(233,85,67,0.35)] transition hover:bg-[#D44432]"
            >
              Seguir el recorrido 3D
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>

            <a
              href="#etiqueta"
              className="inline-flex items-center gap-2 rounded-full border border-[#939947]/45 bg-[#FFF994]/55 px-5 py-3.5 text-sm font-semibold text-[#241C14] transition hover:bg-[#FFE04A]"
            >
              Ver etiqueta NOM-051
            </a>

            <a
              href={REGION_15_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#241C14]/20 bg-[#F4ECDC] px-4 py-3 text-xs font-semibold text-[#241C14] transition hover:border-[#939947] hover:bg-[#939947] hover:text-[#FCF8EE]"
            >
              <span>Web Región XV Chiapas</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Right Floating Cue over 3D 40ml Jar Stage */}
        <div className="flex flex-col items-center justify-end lg:col-span-5 lg:min-h-[460px] lg:items-end">
          <div className="mt-auto rounded-2xl border border-[#FFE04A]/55 bg-[#241C14]/82 px-5 py-4 text-[#FCF8EE] shadow-xl backdrop-blur-md">
            <p className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-[#FFE04A]">
              Navegación espacial 3D · 01 / 05
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#FCF8EE]/85">
              Desliza hacia abajo: la cámara sigue nuestra ruta dorada en 3D
              desde el frasco de 40 ml hasta las huertas de Comitán.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
