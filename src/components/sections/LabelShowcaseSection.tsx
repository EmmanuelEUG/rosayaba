"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Download, FileCheck2, Package, ShieldCheck } from "lucide-react";
import { NUTRITION_NOM051 } from "@/data/rosayaba";

type LabelViewTab = "envolvente" | "vertical" | "nutricion";

export function LabelShowcaseSection() {
  const [tab, setTab] = useState<LabelViewTab>("envolvente");

  return (
    <section id="etiqueta" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-3xl border border-[#939947]/25 bg-[#FCF8EE]/90 p-6 backdrop-blur-md sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono-code text-xs uppercase tracking-[0.26em] text-[#E95543]">
                Estación 05 · Diseño de Empaque y Etiqueta NOM-051
              </p>
              <h2 className="font-display mt-2 text-4xl leading-tight font-semibold text-[#241C14] sm:text-6xl">
                Frasco de 40 ml y{" "}
                <span className="italic text-[#939947]">
                  etiqueta profesional de 2.5 cm
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3B3024]/85 sm:text-base">
                Conservamos el isotipo de guayabas y flores y la tipografía serif
                coral original, elevándolos a un estándar comercial completo bajo{" "}
                <strong>{NUTRITION_NOM051.normReference}</strong>.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Vistas de etiqueta profesional"
              className="inline-flex flex-wrap gap-1 self-start rounded-full border border-[#939947]/35 bg-[#F4ECDC] p-1"
            >
              {[
                { id: "envolvente" as const, label: "Banda 11.8 × 2.5 cm" },
                { id: "vertical" as const, label: "Frente/Reverso 2.5 cm" },
                { id: "nutricion" as const, label: "Tabla NOM-051" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === item.id}
                  onClick={() => setTab(item.id)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                    tab === item.id
                      ? "bg-[#E95543] text-[#FCF8EE]"
                      : "text-[#241C14] hover:text-[#E95543]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Label / Nutrition Panel */}
          <div className="mt-8 rounded-2xl border border-[#939947]/30 bg-[#FFFDF7] p-5 shadow-inner sm:p-7">
            {tab === "envolvente" && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#666B2B]">
                      Etiqueta Envolvente Completa · 300 DPI Lista para Imprenta
                    </p>
                    <p className="text-xs text-[#3B3024]/75">
                      Dimensión exacta: 11.8 cm largo × 2.5 cm alto (abraza todo
                      el contorno del frasco mielero de 40 ml)
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href="/brand/etiqueta-envolvente-40ml.png"
                      download="rosayaba-etiqueta-envolvente-40ml-300dpi.png"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E95543] px-4 py-2 text-xs font-semibold text-[#FCF8EE] transition hover:bg-[#D14231]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      PNG 300 DPI
                    </a>
                    <a
                      href="/brand/etiqueta-envolvente-40ml.svg"
                      download="rosayaba-etiqueta-envolvente-40ml.svg"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#939947]/45 bg-[#F4ECDC] px-4 py-2 text-xs font-semibold text-[#241C14] transition hover:bg-[#FFE04A]"
                    >
                      <FileCheck2 className="h-3.5 w-3.5" />
                      SVG Vectorial
                    </a>
                  </div>
                </div>

                <div className="mt-5 overflow-x-auto rounded-2xl border border-[#939947]/25 bg-[#F4ECDC]/60 p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/brand/etiqueta-envolvente-40ml.png"
                    alt="Etiqueta envolvente profesional NOM-051 de Rosayaba (11.8 × 2.5 cm) para frasco de 40 ml"
                    className="mx-auto w-full min-w-[680px] max-w-4xl rounded-lg shadow-lg"
                  />
                </div>
              </div>
            )}

            {tab === "vertical" && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#666B2B]">
                      Formato Compacto · Ancho Máximo 2.5 cm (2.5 × 3.5 cm c/u)
                    </p>
                    <p className="text-xs text-[#3B3024]/75">
                      Juego frente + contraetiqueta legal NOM-051 con QR a escala
                      1:1 para el frasquito de 40 ml.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href="/brand/etiqueta-frontal-2.5cm.png"
                      download="rosayaba-etiqueta-frontal-2.5cm.png"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E95543] px-4 py-2 text-xs font-semibold text-[#FCF8EE]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Frente PNG
                    </a>
                    <a
                      href="/brand/contraetiqueta-2.5cm.png"
                      download="rosayaba-contraetiqueta-2.5cm.png"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#939947]/45 bg-[#F4ECDC] px-4 py-2 text-xs font-semibold text-[#241C14]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Reverso PNG
                    </a>
                  </div>
                </div>

                <div className="mt-6 grid items-center justify-items-center gap-6 sm:grid-cols-2">
                  <div className="flex flex-col items-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/brand/etiqueta-frontal-2.5cm.png"
                      alt="Etiqueta frontal vertical Rosayaba de 2.5 cm de ancho"
                      className="w-56 rounded-xl shadow-xl"
                    />
                    <span className="font-mono-code mt-2 text-[11px] text-[#666B2B]">
                      Frente · 2.5 cm × 3.5 cm
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/brand/contraetiqueta-2.5cm.png"
                      alt="Contraetiqueta legal NOM-051 Rosayaba de 2.5 cm de ancho"
                      className="w-56 rounded-xl shadow-xl"
                    />
                    <span className="font-mono-code mt-2 text-[11px] text-[#666B2B]">
                      Contraetiqueta NOM-051 · 2.5 cm × 3.5 cm
                    </span>
                  </div>
                </div>
              </div>
            )}

            {tab === "nutricion" && (
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h3 className="font-display text-2xl font-bold text-[#241C14]">
                    Declaración Nutrimental ({NUTRITION_NOM051.normReference})
                  </h3>
                  <div className="mt-4 overflow-hidden rounded-2xl border border-[#241C14]/20">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#241C14] text-[#FFF994]">
                        <tr>
                          <th className="px-4 py-2.5 font-semibold">Nutrimento</th>
                          <th className="px-4 py-2.5 text-right font-semibold">
                            Por 100 ml
                          </th>
                          <th className="px-4 py-2.5 text-right font-semibold">
                            Por envase (40 ml)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#939947]/20 bg-white">
                        {NUTRITION_NOM051.rows.map((row) => (
                          <tr
                            key={row.label}
                            className={row.highlight ? "bg-[#FFF994]/22 font-semibold" : ""}
                          >
                            <td
                              className={`px-4 py-2 ${row.indent ? "pl-8 text-[#5A5246]" : "text-[#241C14]"}`}
                            >
                              {row.label}
                            </td>
                            <td className="font-mono-code px-4 py-2 text-right">
                              {row.per100ml}
                            </td>
                            <td className="font-mono-code px-4 py-2 text-right text-[#666B2B]">
                              {row.perJar40ml}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-4 lg:col-span-5">
                  <div className="rounded-2xl border border-[#241C14]/20 bg-[#F4ECDC] p-5">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#241C14]">
                      <ShieldCheck className="h-4 w-4 text-[#E95543]" />
                      Sello Compacto NOM-051
                    </div>
                    <p className="mt-2 font-mono-code text-xs font-bold text-[#E95543]">
                      {NUTRITION_NOM051.sealsSummary}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#3B3024]">
                      {NUTRITION_NOM051.miniSealReason}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#E95543]/40 bg-[#FFF994]/45 p-5">
                    <p className="font-mono-code text-xs font-bold text-[#241C14]">
                      Declaración de alérgenos: {NUTRITION_NOM051.allergens}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#3B3024]">
                      Elaborado sin conservadores sintéticos ni colorantes
                      artificiales. Mantener en lugar fresco y refrigerar tras
                      abrir.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Split: Real 40ml Jar Photo + Packaging & Brand Specs */}
          <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
            <div className="overflow-hidden rounded-3xl border border-[#939947]/30 bg-[#FFFDF7] lg:col-span-7">
              <div className="relative h-full min-h-[280px] w-full sm:min-h-[340px]">
                <Image
                  src="/brand/frascos-reales.webp"
                  alt="Lote real de frascos mieleros de vidrio de 40 ml con tapa blanca de Rosayaba"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <span className="font-mono-code absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#241C14]/88 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#FFE04A]">
                  <Package className="h-3.5 w-3.5" />
                  Envase Real · 40 ml
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-[#939947]/30 bg-[#241C14] p-6 text-[#FCF8EE] sm:p-7 lg:col-span-5">
              <div>
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFE04A]">
                  Ficha de empaque artesanal
                </p>
                <h3 className="font-display mt-2 text-2xl font-bold text-[#FCF8EE] sm:text-3xl">
                  Frasco mielero de vidrio (40 ml)
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#FCF8EE]/80 sm:text-sm">
                  Vidrio reutilizable tipo panal con tapa hermética blanca,
                  diseñado para conservar intactos los aromas de la guayaba
                  fresca y el chipotle ahumado, vestido con nuestra etiqueta de{" "}
                  <strong className="text-[#FFF994]">2.5 cm</strong> impresa a
                  300 DPI.
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-2xl border border-[#FFF994]/15 bg-[#35291E] p-3">
                    <dt className="font-mono-code text-[10px] uppercase tracking-wider text-[#FFE04A]">
                      Contenido neto
                    </dt>
                    <dd className="mt-1 font-semibold text-[#FCF8EE]">
                      40 ml (~45 g)
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-[#FFF994]/15 bg-[#35291E] p-3">
                    <dt className="font-mono-code text-[10px] uppercase tracking-wider text-[#FFE04A]">
                      Etiqueta máxima
                    </dt>
                    <dd className="mt-1 font-semibold text-[#FCF8EE]">
                      2.5 cm · 300 DPI
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-[#FFF994]/15 bg-[#35291E] p-3">
                    <dt className="font-mono-code text-[10px] uppercase tracking-wider text-[#FFE04A]">
                      Normativa
                    </dt>
                    <dd className="mt-1 font-semibold text-[#FCF8EE]">
                      NOM-051 · 2 Sellos
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-[#FFF994]/15 bg-[#35291E] p-3">
                    <dt className="font-mono-code text-[10px] uppercase tracking-wider text-[#FFE04A]">
                      Alérgeno
                    </dt>
                    <dd className="mt-1 font-semibold text-[#FCF8EE]">
                      Mostaza
                    </dd>
                  </div>
                </dl>
              </div>

              <a
                href="/brand/rosayaba-isotipo.png"
                download="rosayaba-isotipo-transparente.png"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#FFE04A] px-5 py-3 text-xs font-bold text-[#241C14] transition hover:bg-[#FFF994]"
              >
                <Download className="h-4 w-4" />
                Descargar isotipo sin fondo (PNG)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
