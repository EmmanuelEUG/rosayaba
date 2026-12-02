"use client";

import React from "react";
import { Compass, Eye, Heart, Sprout } from "lucide-react";
import { BRAND_INFO } from "@/data/rosayaba";
import { TiltCard3D } from "@/components/ui/TiltCard3D";

export function IdentitySection() {
  return (
    <section id="identidad" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl rounded-3xl border border-[#939947]/20 bg-[#FCF8EE]/82 p-6 backdrop-blur-md sm:p-8">
          <p className="font-mono-code text-xs uppercase tracking-[0.26em] text-[#939947]">
            Estación 02 · Identidad Empresarial
          </p>
          <h2 className="font-display mt-2 text-4xl leading-tight font-semibold text-[#241C14] sm:text-6xl">
            Misión, visión y{" "}
            <span className="italic text-[#E95543]">propósito chiapaneco</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#3B3024]/85">
            Nacimos en la Región XV para celebrar el fruto de nuestras huertas y
            convertirlo en un aderezo artesanal digno de la tradición comiteca.
          </p>
        </div>

        {/* Misión & Visión 3D Tilt Cards */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <TiltCard3D className="p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E95543] text-[#FCF8EE] shadow-md">
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-[#E95543]">
                  Nuestra Razón de Ser
                </p>
                <h3 className="font-display text-3xl font-bold text-[#241C14]">
                  Misión
                </h3>
              </div>
            </div>

            <blockquote className="mt-5 rounded-2xl border-l-4 border-[#E95543] bg-[#FFF994]/35 p-4 text-base font-semibold leading-relaxed text-[#241C14]">
              «{BRAND_INFO.mission.core}»
            </blockquote>

            <p className="mt-4 text-sm leading-relaxed text-[#3B3024]/85">
              {BRAND_INFO.mission.enriched}
            </p>
          </TiltCard3D>

          <TiltCard3D surface="dark" className="p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFE04A] text-[#241C14] shadow-md">
                <Eye className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-[#FFE04A]">
                  Hacia Dónde Caminamos
                </p>
                <h3 className="font-display text-3xl font-bold text-[#FCF8EE]">
                  Visión
                </h3>
              </div>
            </div>

            <blockquote className="mt-5 rounded-2xl border-l-4 border-[#FFE04A] bg-[#FCF8EE]/10 p-4 text-base font-semibold leading-relaxed text-[#FFF994]">
              «{BRAND_INFO.vision.core}»
            </blockquote>

            <p className="mt-4 text-sm leading-relaxed text-[#FCF8EE]/82">
              {BRAND_INFO.vision.enriched}
            </p>
          </TiltCard3D>
        </div>

        {/* 4 Artisanal Values */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BRAND_INFO.values.map((val, idx) => (
            <TiltCard3D key={val.title} className="p-5" maxTilt={7}>
              <div className="flex items-center justify-between">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#241C14]"
                  style={{ backgroundColor: val.accent }}
                >
                  {idx % 2 === 0 ? (
                    <Sprout className="h-4 w-4" />
                  ) : (
                    <Heart className="h-4 w-4" />
                  )}
                </span>
                <span className="font-mono-code text-[11px] text-[#939947]">
                  0{idx + 1}
                </span>
              </div>
              <h4 className="font-display mt-3 text-2xl font-semibold text-[#241C14]">
                {val.title}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[#3B3024]/85">
                {val.text}
              </p>
            </TiltCard3D>
          ))}
        </div>
      </div>
    </section>
  );
}
