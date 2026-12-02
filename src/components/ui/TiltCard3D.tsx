"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  surface?: "light" | "dark";
  maxTilt?: number;
}

/**
 * Hardware-accelerated 3D perspective tilt card adapted from 21st.dev OptimizedTiltCard
 * with warm traditional golden-solar / guava-coral sheen (zero neon).
 */
export function TiltCard3D({
  children,
  className = "",
  surface = "light",
  maxTilt = 8,
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const touchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [touchActive, setTouchActive] = useState(false);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (touchTimeoutRef.current !== null) clearTimeout(touchTimeoutRef.current);
    };
  }, []);

  const applyVars = useCallback(
    (px: number, py: number, rotX: number, rotY: number, scale: number) => {
      const card = cardRef.current;
      if (!card) return;
      card.style.setProperty("--pointer-x", `${px}%`);
      card.style.setProperty("--pointer-y", `${py}%`);
      card.style.setProperty("--rotate-x", `${rotX}deg`);
      card.style.setProperty("--rotate-y", `${rotY}deg`);
      card.style.setProperty("--card-scale", `${scale}`);
    },
    [],
  );

  const updateFromPoint = useCallback(
    (clientX: number, clientY: number) => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const px = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
      const py = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
      const rotY = ((px - 50) / 50) * maxTilt;
      const rotX = ((py - 50) / 50) * -maxTilt;

      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() =>
        applyVars(px, py, rotX, rotY, 1.025),
      );
    },
    [applyVars, maxTilt],
  );

  const resetTilt = useCallback(() => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() =>
      applyVars(50, 50, 0, 0, 1),
    );
  }, [applyVars]);

  const handleTouchStart = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const t = e.touches[0];
      if (!t) return;
      if (touchTimeoutRef.current) clearTimeout(touchTimeoutRef.current);
      updateFromPoint(t.clientX, t.clientY);
      setTouchActive(true);
    },
    [updateFromPoint],
  );

  const handleTouchEnd = useCallback(() => {
    resetTilt();
    touchTimeoutRef.current = setTimeout(() => setTouchActive(false), 320);
  }, [resetTilt]);

  const baseClass =
    surface === "dark"
      ? "border-[#FFF994]/20 bg-[#2A2017]/92 text-[#FCF8EE] shadow-[0_20px_50px_rgba(36,28,20,0.35)]"
      : "border-[#939947]/30 bg-[#FFFDF7]/92 text-[#241C14] shadow-[0_18px_45px_rgba(36,28,20,0.09)]";

  return (
    <div
      ref={cardRef}
      onMouseMove={(e) => updateFromPoint(e.clientX, e.clientY)}
      onMouseLeave={resetTilt}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      className={`group relative overflow-hidden rounded-3xl border backdrop-blur-md transition-colors duration-300 hover:border-[#E95543]/50 ${baseClass} ${className}`}
      style={
        {
          transform:
            "perspective(1100px) rotateX(var(--rotate-x, 0deg)) rotateY(var(--rotate-y, 0deg)) scale(var(--card-scale, 1))",
          transition: "transform 0.35s cubic-bezier(0.23, 1, 0.32, 1)",
          "--pointer-x": "50%",
          "--pointer-y": "50%",
          "--rotate-x": "0deg",
          "--rotate-y": "0deg",
          "--card-scale": "1",
        } as React.CSSProperties
      }
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
          touchActive ? "opacity-100" : ""
        }`}
        style={{
          background:
            "radial-gradient(380px circle at var(--pointer-x) var(--pointer-y), rgba(255,224,74,0.22), rgba(255,151,129,0.1) 45%, transparent 72%)",
        }}
      />
      <div className="relative z-20 h-full">{children}</div>
    </div>
  );
}
