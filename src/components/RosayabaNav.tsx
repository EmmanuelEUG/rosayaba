"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_STOPS, REGION_15_URL } from "@/data/rosayaba";

export function RosayabaNav() {
  const [activeId, setActiveId] = useState(NAV_STOPS[0].id);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH > 0) {
        setProgress(Math.min(100, Math.max(0, (window.scrollY / docH) * 100)));
      }
      for (let i = NAV_STOPS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_STOPS[i].id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) {
          setActiveId(NAV_STOPS[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Navegación principal de Rosayaba"
        className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-[#939947]/35 bg-[#FCF8EE]/92 px-3.5 py-2 text-[#241C14] shadow-[0_14px_40px_rgba(36,28,20,0.14)] backdrop-blur-xl sm:px-5"
      >
        <a
          href="#inicio"
          className="flex items-center gap-2.5 transition hover:opacity-85"
        >
          <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-[#FFF994]/65 ring-1 ring-[#FFE04A]">
            <Image
              src="/brand/rosayaba-isotipo.webp"
              alt="Isotipo Rosayaba"
              fill
              sizes="32px"
              className="object-contain p-0.5"
            />
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-[#D93E30]">
            Rosayaba
          </span>
        </a>

        {/* Desktop 3D Path Waypoints */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_STOPS.map((stop) => {
            const isActive = activeId === stop.id;
            return (
              <li key={stop.id}>
                <a
                  href={`#${stop.id}`}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? "bg-[#E95543] text-[#FCF8EE] shadow-sm"
                      : "text-[#3B3024]/80 hover:bg-[#FFF994]/60 hover:text-[#241C14]"
                  }`}
                >
                  <span className="font-mono-code mr-1 text-[10px] opacity-75">
                    {stop.number}
                  </span>
                  {stop.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          {/* Direct Cross-Link to Región XV Landing */}
          <a
            href={REGION_15_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 rounded-full border border-[#939947]/45 bg-[#CFD55F]/35 px-3.5 py-1.5 text-xs font-semibold text-[#2E3310] transition hover:bg-[#939947] hover:text-[#FCF8EE] sm:inline-flex"
          >
            <span>Región XV</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label="Abrir menú de navegación"
            className="flex items-center gap-1.5 rounded-full border border-[#939947]/35 bg-[#F4ECDC] px-3 py-1.5 text-xs font-semibold text-[#241C14] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>Ruta</span>
          </button>
        </div>
      </nav>

      {/* Scroll Path Progress Hairline */}
      <div className="mx-auto mt-1.5 h-[3px] max-w-5xl overflow-hidden rounded-full bg-[#241C14]/12">
        <div
          className="h-full bg-gradient-to-r from-[#939947] via-[#FFE04A] to-[#E95543] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="mx-auto mt-2 max-w-md rounded-2xl border border-[#939947]/35 bg-[#FCF8EE]/98 p-3 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_STOPS.map((stop) => (
              <a
                key={stop.id}
                href={`#${stop.id}`}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold ${
                  activeId === stop.id
                    ? "bg-[#E95543] text-[#FCF8EE]"
                    : "bg-[#F4ECDC] text-[#241C14]"
                }`}
              >
                <span className="font-mono-code text-[10px] opacity-75">
                  {stop.number}
                </span>
                <span>{stop.label}</span>
              </a>
            ))}
            <a
              href={REGION_15_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-2 mt-1 flex items-center justify-center gap-1.5 rounded-xl bg-[#939947] px-3 py-2.5 text-xs font-semibold text-[#FCF8EE]"
            >
              <span>Explorar Web Región XV Chiapas</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
