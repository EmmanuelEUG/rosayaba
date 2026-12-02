import React from "react";

export function RosayabaJourneyFallback() {
  return (
    <div
      data-testid="rosayaba-3d-fallback"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FCF8EE]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_22%,rgba(255,224,74,0.28),transparent_55%),radial-gradient(ellipse_at_18%_76%,rgba(255,151,129,0.22),transparent_55%),radial-gradient(ellipse_at_55%_55%,rgba(207,213,95,0.16),transparent_60%)]" />
      <svg
        className="absolute inset-0 h-full w-full opacity-35"
        viewBox="0 0 1200 900"
        preserveAspectRatio="none"
      >
        <path
          d="M 960 -40 C 1020 180, 220 260, 260 460 C 300 660, 980 680, 860 940"
          fill="none"
          stroke="#939947"
          strokeWidth="3"
          strokeDasharray="10 10"
        />
        <path
          d="M 980 -40 C 1040 180, 240 260, 280 460 C 320 660, 1000 680, 880 940"
          fill="none"
          stroke="#E95543"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
      </svg>
    </div>
  );
}
