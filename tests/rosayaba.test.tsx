import fs from "fs";
import path from "path";
import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/three/webglSupport", () => ({
  hasWebGLSupport: () => false,
  prefersReducedMotion: () => true,
  useWebGLSupported: () => false,
  usePrefersReducedMotion: () => true,
}));

vi.mock("qrcode", () => ({
  default: {
    toDataURL: vi.fn().mockResolvedValue("data:image/png;base64,ROSAYABAQR"),
  },
}));

import {
  BRAND_INFO,
  NUTRITION_NOM051,
  RECIPE_BATCH,
  REGION_15_URL,
} from "@/data/rosayaba";
import { RosayabaExperience } from "@/components/RosayabaExperience";

describe("Rosayaba Brand, Assets, NOM-051 Labels & Interactive 3D Experience", () => {
  it("has all extracted brand assets, 300 DPI NOM-051 labels, real jar photo, and 60 scroll frames on disk", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    for (const rel of [
      "brand/rosayaba-isotipo.png",
      "brand/rosayaba-isotipo.webp",
      "brand/etiqueta-envolvente-40ml.png",
      "brand/etiqueta-envolvente-40ml.svg",
      "brand/etiqueta-frontal-2.5cm.png",
      "brand/contraetiqueta-2.5cm.png",
      "brand/frascos-reales.webp",
      "images/rosario-castellanos.webp",
      "images/frutales-guayaba.webp",
    ]) {
      expect(fs.existsSync(path.join(publicDir, rel)), `Missing ${rel}`).toBe(true);
    }

    const framesDir = path.join(publicDir, "frames/elaboracion");
    const frames = fs
      .readdirSync(framesDir)
      .filter((f) => /^frame_\d{3}\.webp$/.test(f));
    expect(frames).toHaveLength(60);
  });

  it("matches exact Rosayaba specifications (40 ml, 5 ingredients summing 100%, NOM-051, Region 15 link)", () => {
    expect(BRAND_INFO.name).toBe("Rosayaba");
    expect(BRAND_INFO.jarVolumeMl).toBe(40);
    expect(RECIPE_BATCH.ingredients).toHaveLength(5);
    const pctSum = RECIPE_BATCH.ingredients.reduce(
      (sum, i) => sum + parseInt(i.percentage, 10),
      0,
    );
    expect(pctSum).toBe(100);
    expect(RECIPE_BATCH.steps).toHaveLength(4);
    expect(NUTRITION_NOM051.allergens).toContain("MOSTAZA");
    expect(REGION_15_URL).toBe("https://region-15-chiapas.vercel.app");
  });

  it("renders full Rosayaba experience with WebGL fallback, proportion toggle, label tabs, Region 15 link, and QR modal", async () => {
    render(<RosayabaExperience />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Rosayaba/i }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("rosayaba-3d-fallback")).toBeInTheDocument();
    expect(screen.getByTestId("jar-3d-fallback")).toBeInTheDocument();
    expect(
      screen.getByTestId("scroll-frame-canvas-viaje-artesanal"),
    ).toBeInTheDocument();

    // Verify cross-links to Region 15 exist
    const regionLinks = screen
      .getAllByRole("link")
      .filter((el) => el.getAttribute("href") === REGION_15_URL);
    expect(regionLinks.length).toBeGreaterThanOrEqual(2);

    // Toggle ingredient proportions from 40ml jar to 6-jar batch
    expect(screen.getByText(/26\.5 g/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Lote \(6 frascos\)/i }));
    expect(screen.getByText(/160 g de pulpa sin semillas/i)).toBeInTheDocument();

    // Switch label tabs to NOM-051 nutrition table
    fireEvent.click(screen.getByRole("tab", { name: /Tabla NOM-051/i }));
    expect(screen.getByText(/108 kcal \(456 kJ\)/i)).toBeInTheDocument();
    expect(screen.getByText(/CONTIENE: MOSTAZA/i)).toBeInTheDocument();

    // Open and close QR modal cleanly with body scroll lock + focus restoration
    const qrTrigger = screen.getByRole("button", { name: /Mostrar código QR/i });
    qrTrigger.focus();
    fireEvent.click(qrTrigger);
    expect(document.body.style.overflow).toBe("hidden");
    await waitFor(() => {
      expect(screen.getByAltText(/Código QR de Rosayaba/i)).toHaveAttribute(
        "src",
        "data:image/png;base64,ROSAYABAQR",
      );
    });
    fireEvent.keyDown(window, { key: "Escape" });
    expect(document.body.style.overflow).toBe("");
    expect(document.activeElement).toBe(qrTrigger);
  });
});
