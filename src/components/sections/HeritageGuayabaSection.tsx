"use client";

import React from "react";
import Image from "next/image";
import { BookOpen, HeartPulse, Leaf, Quote, Sprout, Sun } from "lucide-react";
import { GUAYABA_SCIENCE, ROSARIO_TRIBUTE } from "@/data/rosayaba";
import { TiltCard3D } from "@/components/ui/TiltCard3D";

const GUAYABA_ICONS = [Sprout, Sun, Leaf, HeartPulse];

export function HeritageGuayabaSection() {
  return (
    <section id="herencia" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Part 1: Rosario Castellanos Tribute */}
        <div className="rounded-3xl border-2 border-[#939947]/30 bg-[#241C14]/94 p-6 text-[#FCF8EE] shadow-2xl backdrop-blur-md sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border-2 border-[#FFE04A]/45 bg-[#19130D]">
                <Image
                  src={ROSARIO_TRIBUTE.portrait}
                  alt="Grabado retrato de la poeta y escritora Rosario Castellanos"
                  fill
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  className="archival-duotone object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#241C14] via-transparent to-transparent" />
                <div className="absolute right-4 bottom-4 left-4">
                  <span className="font-mono-code rounded-full bg-[#FFE04A] px-2.5 py-0.5 text-[10px] font-bold text-[#241C14]">
                    {ROSARIO_TRIBUTE.years}
                  </span>
                  <p className="font-display mt-1.5 text-2xl font-semibold text-[#FCF8EE]">
                    {ROSARIO_TRIBUTE.name}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="font-mono-code inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.24em] text-[#FFE04A]">
                <BookOpen className="h-3.5 w-3.5 text-[#FF9781]" />
                Estación 04 · Personaje Inspirador
              </p>
              <h2 className="font-display mt-2 text-4xl leading-tight font-semibold text-[#FCF8EE] sm:text-5xl">
                El origen de nuestro nombre:{" "}
                <span className="italic text-[#FF9781]">Rosario + Guayaba</span>
              </h2>
              <p className="font-mono-code mt-2 text-xs text-[#CFD55F]">
                {ROSARIO_TRIBUTE.roles}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#FCF8EE]/85 sm:text-base">
                {ROSARIO_TRIBUTE.summary}
              </p>

              <p className="mt-4 rounded-2xl border border-[#FFE04A]/30 bg-[#35291E] p-4 text-sm leading-relaxed text-[#FFF994]">
                {ROSARIO_TRIBUTE.whyOurName}
              </p>

              <blockquote className="mt-4 flex gap-2.5 text-xs italic leading-relaxed text-[#FCF8EE]/75">
                <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#E95543]" />
                <span>{ROSARIO_TRIBUTE.quote}</span>
              </blockquote>
            </div>
          </div>
        </div>

        {/* Part 2: La Guayaba — Siembra, Cosecha, Nutrición y Salud */}
        <div className="mt-14 grid items-end gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#939947]/25 bg-[#FCF8EE]/88 p-6 backdrop-blur-md lg:col-span-7">
            <p className="font-mono-code text-xs uppercase tracking-[0.24em] text-[#939947]">
              Nuestro Fruto · {GUAYABA_SCIENCE.scientificName}
            </p>
            <h3 className="font-display mt-2 text-4xl font-semibold text-[#241C14] sm:text-5xl">
              La Guayaba:{" "}
              <span className="italic text-[#E95543]">
                siembra, cosecha y salud
              </span>
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#3B3024]/85 sm:text-base">
              Fruto generoso de las huertas comitecas: su cultivo manual y su
              extraordinario perfil nutricional sostienen el corazón de Rosayaba.
            </p>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border-2 border-[#939947]/30 shadow-lg lg:col-span-5">
            <Image
              src={GUAYABA_SCIENCE.originImage}
              alt="Guayabas frescas de pulpa rosada recién cosechadas"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#241C14]/80 via-transparent to-transparent" />
            <span className="font-mono-code absolute bottom-3 left-4 text-[11px] uppercase tracking-wider text-[#FFF994]">
              Psidium guajava · Cosecha manual
            </span>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GUAYABA_SCIENCE.cards.map((card, idx) => {
            const Icon = GUAYABA_ICONS[idx % GUAYABA_ICONS.length];
            return (
              <TiltCard3D key={card.eyebrow} className="p-5" maxTilt={8}>
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFF994] text-[#241C14] ring-1 ring-[#FFE04A]">
                  <Icon className="h-5 w-5 text-[#E95543]" />
                </span>
                <p className="font-mono-code mt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#939947]">
                  {card.eyebrow}
                </p>
                <h4 className="font-display mt-1 text-2xl font-bold text-[#241C14]">
                  {card.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#3B3024]/85">
                  {card.detail}
                </p>
              </TiltCard3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}
