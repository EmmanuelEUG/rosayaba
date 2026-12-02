"use client";

import React, { useState } from "react";
import { ChefHat, Flame, Scale, UtensilsCrossed } from "lucide-react";
import { RECIPE_BATCH } from "@/data/rosayaba";
import { TiltCard3D } from "@/components/ui/TiltCard3D";

export function ProductCraftSection() {
  const [measureMode, setMeasureMode] = useState<"batch" | "jar">("jar");
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="aderezo" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#939947]/25 bg-[#FCF8EE]/88 p-6 backdrop-blur-md sm:p-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-code text-xs uppercase tracking-[0.26em] text-[#E95543]">
              Estación 03 · Nuestro Producto Estrella
            </p>
            <h2 className="font-display mt-2 text-4xl leading-tight font-semibold text-[#241C14] sm:text-6xl">
              Aderezo de{" "}
              <span className="italic text-[#E95543]">Guayaba con Chipotle</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3B3024]/85">
              Solo cinco ingredientes naturales en equilibrio exacto:{" "}
              <strong>{RECIPE_BATCH.flavorProfile}</strong>.
            </p>
          </div>

          {/* Interactive Batch vs 40ml Jar Proportion Switcher */}
          <div className="inline-flex self-start rounded-full border border-[#939947]/35 bg-[#F4ECDC] p-1">
            <button
              type="button"
              onClick={() => setMeasureMode("jar")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                measureMode === "jar"
                  ? "bg-[#E95543] text-[#FCF8EE]"
                  : "text-[#241C14] hover:text-[#E95543]"
              }`}
            >
              <Scale className="h-3.5 w-3.5" />
              Por frasco (40 ml)
            </button>
            <button
              type="button"
              onClick={() => setMeasureMode("batch")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                measureMode === "batch"
                  ? "bg-[#E95543] text-[#FCF8EE]"
                  : "text-[#241C14] hover:text-[#E95543]"
              }`}
            >
              <ChefHat className="h-3.5 w-3.5" />
              Lote (6 frascos)
            </button>
          </div>
        </div>

        {/* 5 Real Ingredients with Realistic Proportions */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {RECIPE_BATCH.ingredients.map((ing) => (
            <TiltCard3D key={ing.id} className="flex flex-col justify-between p-5" maxTilt={9}>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="h-4 w-4 rounded-full ring-2 ring-[#241C14]/15"
                    style={{ backgroundColor: ing.swatch }}
                  />
                  <span className="font-mono-code rounded-full bg-[#F4ECDC] px-2.5 py-0.5 text-xs font-bold text-[#241C14]">
                    {ing.percentage}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-2xl font-bold text-[#241C14]">
                  {ing.name}
                </h3>

                <p className="font-mono-code mt-2 rounded-xl bg-[#FFF994]/50 px-3 py-1.5 text-xs font-bold text-[#9F2E21]">
                  {measureMode === "jar" ? ing.perJar40ml : ing.perBatch}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-[#3B3024]/85">
                  {ing.role}
                </p>
              </div>

              <p className="mt-3 border-t border-[#939947]/20 pt-2.5 text-[11px] text-[#666B2B]">
                {ing.originNote}
              </p>
            </TiltCard3D>
          ))}
        </div>

        {/* 4-Step Artisanal Preparation Process */}
        <div className="mt-10 rounded-3xl border-2 border-[#939947]/30 bg-[#241C14]/94 p-6 text-[#FCF8EE] shadow-2xl backdrop-blur-md sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono-code inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-[#FFE04A]">
                <Flame className="h-3.5 w-3.5 text-[#FF9781]" />
                Elaboración Paso a Paso
              </p>
              <h3 className="font-display mt-1 text-3xl font-semibold sm:text-4xl">
                Cómo preparamos cada lote artesanal
              </h3>
            </div>
            <span className="font-mono-code rounded-full border border-[#FFF994]/30 bg-[#35291E] px-3.5 py-1.5 text-[11px] text-[#FFF994]">
              {RECIPE_BATCH.yieldLabel}
            </span>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {RECIPE_BATCH.steps.map((s, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`flex flex-col rounded-2xl border p-5 text-left transition ${
                    isActive
                      ? "border-[#FFE04A] bg-[#35291E] shadow-[0_12px_32px_rgba(255,224,74,0.16)]"
                      : "border-[#FFF994]/15 bg-[#FCF8EE]/[0.04] hover:border-[#FF9781]/50"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono-code flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                        isActive
                          ? "bg-[#E95543] text-[#FCF8EE]"
                          : "bg-[#FFE04A]/20 text-[#FFE04A]"
                      }`}
                    >
                      0{s.step}
                    </span>
                    <span className="font-mono-code text-[11px] text-[#CFD55F]">
                      {s.duration}
                    </span>
                  </div>
                  <h4 className="font-display mt-3 text-2xl font-semibold text-[#FCF8EE]">
                    {s.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#FFF994]/90">
                    {s.originalSummary}
                  </p>
                  <p className="mt-2.5 border-t border-[#FFF994]/12 pt-2.5 text-xs leading-relaxed text-[#FCF8EE]/75">
                    {s.craftDetail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gourmet Pairings */}
        <div className="mt-8 rounded-3xl border border-[#939947]/25 bg-[#F4ECDC]/92 p-6 backdrop-blur-md sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#666B2B]">
            <UtensilsCrossed className="h-4 w-4 text-[#E95543]" />
            <span>¿Con qué disfrutar Rosayaba? · Maridajes Sugeridos</span>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RECIPE_BATCH.pairings.map((p) => (
              <div
                key={p.dish}
                className="rounded-2xl border border-[#939947]/20 bg-[#FFFDF7] p-4 shadow-sm"
              >
                <h4 className="font-display text-xl font-bold text-[#241C14]">
                  {p.dish}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3B3024]/80">
                  {p.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
