"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import QRCode from "qrcode";
import {
  ArrowUp,
  ArrowUpRight,
  Compass,
  Download,
  QrCode,
  X,
} from "lucide-react";
import { BRAND_INFO, REGION_15_URL } from "@/data/rosayaba";

export function FooterRosayaba() {
  const [qrOpen, setQrOpen] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [qrError, setQrError] = useState(false);
  const [currentUrl, setCurrentUrl] = useState("");
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!qrOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const url =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://rosayaba.vercel.app";

    let cancelled = false;
    QRCode.toDataURL(url, {
      width: 512,
      margin: 2,
      errorCorrectionLevel: "H",
      color: { dark: "#241C14", light: "#FFFFFF" },
    })
      .then((dataUrl) => {
        if (!cancelled) {
          setCurrentUrl(url);
          setQrError(false);
          setQrDataUrl(dataUrl);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setCurrentUrl(url);
          setQrDataUrl("");
          setQrError(true);
        }
      });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQrOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelled = true;
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [qrOpen]);

  return (
    <footer className="relative z-20 border-t border-[#FFF994]/20 bg-[#241C14] py-16 text-[#FCF8EE]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Prominent Bidirectional Bridge Banner to Región XV de Chiapas */}
        <div className="mb-12 overflow-hidden rounded-3xl border-2 border-[#FFE04A]/40 bg-gradient-to-r from-[#35291E] via-[#2C2419] to-[#3B3E1F] p-6 shadow-2xl sm:p-9">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="font-mono-code inline-flex items-center gap-1.5 rounded-full bg-[#FFE04A]/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFE04A]">
                <Compass className="h-3.5 w-3.5" />
                Explora Nuestra Tierra de Origen
              </span>
              <h2 className="font-display mt-3 text-3xl font-semibold text-[#FCF8EE] sm:text-5xl">
                Región XV: Meseta Comiteca{" "}
                <span className="italic text-[#FFE04A]">Tojolabal</span>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#FCF8EE]/80">
                ¿Quieres conocer el mapa satelital de los 7 municipios, el clima,
                los trajes regionales, las recetas comitecas y la biodiversidad
                de donde nace Rosayaba? Visita nuestra exhibición regional.
              </p>
            </div>

            <a
              href={REGION_15_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#FFE04A] px-6 py-4 text-sm font-bold text-[#241C14] shadow-lg transition hover:bg-[#FFF994]"
            >
              <span>Visitar Web Región XV Chiapas</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Brand Footer Row */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#FFF994]/15 pb-10 md:flex-row md:items-end">
          <div className="flex items-center gap-4">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#FFE04A]/50 bg-[#FCF8EE] p-1">
              <Image
                src="/brand/rosayaba-isotipo.webp"
                alt="Isotipo Rosayaba"
                fill
                sizes="56px"
                className="object-contain p-1"
              />
            </div>
            <div>
              <h3 className="font-display text-3xl font-bold text-[#FF9781]">
                {BRAND_INFO.name}
              </h3>
              <p className="font-display text-base italic text-[#FFE04A]">
                {BRAND_INFO.tagline}
              </p>
              <p className="mt-1 text-xs text-[#FCF8EE]/65">
                {BRAND_INFO.origin}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#E95543] px-5 py-2.5 text-xs font-semibold text-[#FCF8EE] shadow-md transition hover:bg-[#D44432]"
            >
              <QrCode className="h-4 w-4" />
              Mostrar código QR
            </button>
            <a
              href="#inicio"
              className="inline-flex items-center gap-2 rounded-full border border-[#FFF994]/35 bg-[#35291E] px-5 py-2.5 text-xs font-medium text-[#FFF994] transition hover:bg-[#FFE04A] hover:text-[#241C14]"
            >
              <ArrowUp className="h-4 w-4" />
              Volver arriba
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-[#FCF8EE]/55">
          <span>
            Rosayaba · Aderezo Artesanal de Guayaba con Chipotle · Frasco 40 ml
          </span>
          <span className="font-mono-code text-[#CFD55F]">
            Comitán de Domínguez, Chiapas · México
          </span>
        </div>
      </div>

      {/* Dynamic QR Modal */}
      {qrOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#241C14]/82 p-4 backdrop-blur-sm"
          onClick={() => setQrOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Código QR de Rosayaba"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm overscroll-contain rounded-3xl border-2 border-[#FFE04A]/45 bg-[#FCF8EE] p-6 text-center text-[#241C14] shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#939947]">
                QR Oficial · Rosayaba
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setQrOpen(false)}
                aria-label="Cerrar código QR"
                className="rounded-full bg-[#F4ECDC] p-1.5 text-[#241C14] hover:bg-[#E95543] hover:text-[#FCF8EE]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex justify-center rounded-2xl border border-[#939947]/25 bg-white p-4">
              {qrDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={qrDataUrl}
                  alt="Código QR de Rosayaba"
                  className="h-56 w-56"
                />
              ) : qrError ? (
                <div className="flex h-56 w-56 items-center justify-center px-4 text-xs text-[#991B1B]">
                  No se pudo generar el código QR.
                </div>
              ) : (
                <div className="flex h-56 w-56 items-center justify-center text-xs text-[#241C14]">
                  Generando código QR...
                </div>
              )}
            </div>

            <p className="font-mono-code mt-4 break-all text-[11px] text-[#3B3024]/80">
              {currentUrl}
            </p>

            {qrDataUrl && (
              <a
                href={qrDataUrl}
                download="qr-rosayaba.png"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E95543] px-4 py-2.5 text-xs font-semibold text-[#FCF8EE] transition hover:bg-[#D44432]"
              >
                <Download className="h-4 w-4" />
                Descargar PNG del QR
              </a>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
