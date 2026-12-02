import React from "react";

export function JarShowcaseFallback() {
  return (
    <div
      data-testid="jar-3d-fallback"
      className="flex h-full w-full flex-col items-center justify-center rounded-2xl bg-[radial-gradient(circle_at_50%_45%,rgba(255,249,148,0.4),rgba(36,28,20,0.95)_74%)] p-6 text-center"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/rosayaba-isotipo.png"
        alt="Isotipo Rosayaba"
        className="h-28 w-28 object-contain drop-shadow-xl"
      />
      <p className="font-mono-code mt-3 text-[11px] uppercase tracking-[0.2em] text-[#FFE04A]">
        Frasco Artesanal 40 ml
      </p>
      <p className="mt-1 text-xs text-[#FCF8EE]/80">
        Vidrio panal · Etiqueta NOM-051 de 2.5 cm
      </p>
    </div>
  );
}
