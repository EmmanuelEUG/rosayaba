#!/usr/bin/env node
import fs from "fs";
import path from "path";
import QRCode from "qrcode";
import sharp from "sharp";

const targetUrl = process.argv[2] || "https://rosayaba.vercel.app";
const rootDir = process.cwd();
const brandDir = path.join(rootDir, "public/brand");
const exportsDir = path.join(rootDir, "exports");
fs.mkdirSync(brandDir, { recursive: true });
fs.mkdirSync(exportsDir, { recursive: true });

// Read transparent extracted isotipo (guavas + flowers) as base64 data URI
const isotipoBuf = fs.readFileSync(path.join(brandDir, "rosayaba-isotipo.png"));
const isotipoDataUri = `data:image/png;base64,${isotipoBuf.toString("base64")}`;

// Generate crisp SVG QR code matrix for targetUrl
const qrDataUri = await QRCode.toDataURL(targetUrl, {
  width: 320,
  margin: 1,
  errorCorrectionLevel: "M",
  color: { dark: "#241C14", light: "#FCF8EE" },
});

// Helper: NOM-051 compact numerical seal for mini jars (<= 40 cm² principal display area)
function nom051MiniSeal(x, y, size) {
  const s = size;
  const k = s * 0.2929;
  const pts = [
    [k, 0],
    [s - k, 0],
    [s, k],
    [s, s - k],
    [s - k, s],
    [k, s],
    [0, s - k],
    [0, k],
  ]
    .map(([px, py]) => `${(x + px).toFixed(2)},${(y + py).toFixed(2)}`)
    .join(" ");

  const innerPad = s * 0.08;
  const si = s - innerPad * 2;
  const ki = si * 0.2929;
  const innerPts = [
    [ki, 0],
    [si - ki, 0],
    [si, ki],
    [si, si - ki],
    [si - ki, si],
    [ki, si],
    [0, si - ki],
    [0, ki],
  ]
    .map(
      ([px, py]) =>
        `${(x + innerPad + px).toFixed(2)},${(y + innerPad + py).toFixed(2)}`,
    )
    .join(" ");

  return `
    <g>
      <polygon points="${pts}" fill="#FFFFFF" stroke="#111111" stroke-width="${(s * 0.04).toFixed(2)}"/>
      <polygon points="${innerPts}" fill="#111111"/>
      <text x="${(x + s / 2).toFixed(2)}" y="${(y + s * 0.55).toFixed(2)}" text-anchor="middle" fill="#FFFFFF" font-family="DejaVu Sans, Arial, sans-serif" font-weight="800" font-size="${(s * 0.42).toFixed(2)}">2</text>
      <text x="${(x + s / 2).toFixed(2)}" y="${(y + s * 0.76).toFixed(2)}" text-anchor="middle" fill="#FFFFFF" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="${(s * 0.135).toFixed(2)}" letter-spacing="0.3">SELLOS</text>
    </g>
  `;
}

// Helper: Traditional Chiapas geometric diamond trim strip
function chiapasTrim(y, width, idPrefix) {
  return `
    <defs>
      <pattern id="${idPrefix}-trim" x="0" y="0" width="24" height="10" patternUnits="userSpaceOnUse">
        <rect width="24" height="10" fill="#939947"/>
        <polygon points="12,1 18,5 12,9 6,5" fill="#E95543"/>
        <polygon points="12,3 15,5 12,7 9,5" fill="#FFE04A"/>
        <circle cx="2" cy="5" r="1.4" fill="#FFF994"/>
        <circle cx="22" cy="5" r="1.4" fill="#FFF994"/>
      </pattern>
    </defs>
    <rect x="0" y="${y}" width="${width}" height="10" fill="url(#${idPrefix}-trim)"/>
  `;
}

// =========================================================================
// 1. ETIQUETA ENVOLVENTE COMPLETA — 118 mm × 25 mm (11.8 cm × 2.5 cm) @ 300 DPI
//    118mm = 1394 px, 25mm = 295 px (use 1400 × 296 viewBox for razor precision)
// =========================================================================
const wrapSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="118mm" height="25mm" viewBox="0 0 1400 296">
  <defs>
    <linearGradient id="wrapBg" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FAF3E0"/>
      <stop offset="30%" stop-color="#FCF8EE"/>
      <stop offset="50%" stop-color="#FFFDF5"/>
      <stop offset="70%" stop-color="#FCF8EE"/>
      <stop offset="100%" stop-color="#FAF3E0"/>
    </linearGradient>
    <radialGradient id="sunHalo" cx="50%" cy="50%" r="48%">
      <stop offset="0%" stop-color="#FFF994" stop-opacity="0.72"/>
      <stop offset="65%" stop-color="#FFE04A" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FCF8EE" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Warm artisanal paper base -->
  <rect width="1400" height="296" fill="url(#wrapBg)"/>
  <ellipse cx="700" cy="148" rx="340" ry="138" fill="url(#sunHalo)"/>

  <!-- Traditional Chiapas top & bottom woven borders -->
  ${chiapasTrim(0, 1400, "top")}
  ${chiapasTrim(286, 1400, "bot")}

  <!-- Fine double hairline frame -->
  <rect x="10" y="16" width="1380" height="264" rx="8" fill="none" stroke="#939947" stroke-width="1.6" stroke-opacity="0.65"/>
  <rect x="16" y="21" width="1368" height="254" rx="5" fill="none" stroke="#E95543" stroke-width="0.9" stroke-opacity="0.45"/>

  <!-- Panel dividers -->
  <line x1="452" y1="30" x2="452" y2="266" stroke="#939947" stroke-width="1.2" stroke-dasharray="4 4" stroke-opacity="0.55"/>
  <line x1="974" y1="30" x2="974" y2="266" stroke="#939947" stroke-width="1.2" stroke-dasharray="4 4" stroke-opacity="0.55"/>

  <!-- ==================== LEFT PANEL: NOM-051 NUTRICIÓN E INGREDIENTES ==================== -->
  <g transform="translate(28, 30)">
    <rect x="0" y="0" width="214" height="236" rx="6" fill="#FFFFFF" stroke="#241C14" stroke-width="1.4"/>
    <rect x="0" y="0" width="214" height="28" rx="5" fill="#241C14"/>
    <text x="107" y="18" text-anchor="middle" fill="#FFF994" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="11.5" letter-spacing="0.5">DECLARACIÓN NUTRIMENTAL</text>

    <text x="8" y="42" fill="#241C14" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="9">Por 100 ml  |  Por envase (40 ml)</text>
    <line x1="6" y1="47" x2="208" y2="47" stroke="#241C14" stroke-width="1.2"/>

    <g font-family="DejaVu Sans, Arial, sans-serif" font-size="9.2" fill="#241C14">
      <text x="8" y="61" font-weight="700">Energía</text><text x="206" y="61" text-anchor="end" font-weight="700">108 kcal | 49 kcal</text>
      <text x="8" y="73" fill="#5A5246" font-size="8.2">(456 kJ / 205 kJ por envase)</text>
      <line x1="6" y1="78" x2="208" y2="78" stroke="#D7CEBC" stroke-width="0.8"/>

      <text x="8" y="91">Proteínas</text><text x="206" y="91" text-anchor="end">1.4 g | 0.6 g</text>
      <line x1="6" y1="96" x2="208" y2="96" stroke="#EAE3D3" stroke-width="0.7"/>

      <text x="8" y="109">Grasas totales</text><text x="206" y="109" text-anchor="end">1.1 g | 0.5 g</text>
      <text x="14" y="121" font-size="8.4" fill="#4A4238">Grasas saturadas / trans</text><text x="206" y="121" text-anchor="end" font-size="8.4">0.1 g / 0 mg</text>
      <line x1="6" y1="126" x2="208" y2="126" stroke="#EAE3D3" stroke-width="0.7"/>

      <text x="8" y="139" font-weight="700">Hidratos de carbono</text><text x="206" y="139" text-anchor="end" font-weight="700">23.2 g | 10.4 g</text>
      <text x="14" y="151" font-size="8.4" fill="#4A4238">Azúcares totales</text><text x="206" y="151" text-anchor="end" font-size="8.4">19.6 g | 8.8 g</text>
      <text x="14" y="163" font-size="8.4" fill="#4A4238">Azúcares añadidos</text><text x="206" y="163" text-anchor="end" font-size="8.4">12.5 g | 5.6 g</text>
      <line x1="6" y1="168" x2="208" y2="168" stroke="#EAE3D3" stroke-width="0.7"/>

      <text x="8" y="181">Fibra dietética</text><text x="206" y="181" text-anchor="end">3.2 g | 1.4 g</text>
      <text x="8" y="195">Sodio</text><text x="206" y="195" text-anchor="end">325 mg | 146 mg</text>
      <line x1="6" y1="200" x2="208" y2="200" stroke="#241C14" stroke-width="1"/>
      <text x="8" y="214" font-weight="700" fill="#666B2B">Vitamina C natural</text><text x="206" y="214" text-anchor="end" font-weight="700" fill="#666B2B">135 mg | 61 mg</text>
      <text x="8" y="227" font-size="7.6" fill="#5A5246">NOM-051-SCFI/SSA1-2010 · Porciones: 1</text>
    </g>

    <!-- Ingredients & Allergen block next to table -->
    <g transform="translate(226, 4)" font-family="DejaVu Sans, Arial, sans-serif" fill="#241C14">
      <text x="0" y="14" font-weight="800" font-size="11" fill="#E95543" letter-spacing="0.6">INGREDIENTES:</text>
      <text x="0" y="31" font-size="9.6">Pulpa de guayaba fresca de</text>
      <text x="0" y="45" font-size="9.6">Comitán (59%), miel de abeja</text>
      <text x="0" y="59" font-size="9.6">artesanal (15%), mostaza</text>
      <text x="0" y="73" font-size="9.6">preparada (11%), jugo de</text>
      <text x="0" y="87" font-size="9.6">limón fresco (8%) y chile</text>
      <text x="0" y="101" font-size="9.6">chipotle adobado (7%).</text>

      <rect x="0" y="113" width="184" height="24" rx="4" fill="#FFF994" stroke="#E95543" stroke-width="1"/>
      <text x="92" y="129" text-anchor="middle" font-weight="800" font-size="9.5" fill="#241C14">CONTIENE: MOSTAZA</text>

      <text x="0" y="155" font-weight="700" font-size="9.2" fill="#666B2B">CONSERVACIÓN:</text>
      <text x="0" y="169" font-size="8.8">Sin conservadores artificiales.</text>
      <text x="0" y="182" font-size="8.8">Manténgase en lugar fresco y</text>
      <text x="0" y="195" font-size="8.8">refrigérese después de abrir.</text>
      <text x="0" y="211" font-size="8.5" fill="#5A5246">Agítese antes de disfrutar.</text>
      <text x="0" y="225" font-size="8" font-weight="700" fill="#241C14">2 SELLOS: EXCESO AZÚCARES · SODIO</text>
    </g>
  </g>

  <!-- ==================== CENTER PANEL: IDENTIDAD VISUAL ROSAYABA ==================== -->
  <g transform="translate(462, 24)">
    <!-- Soft golden medallion behind extracted isotipo -->
    <circle cx="96" cy="124" r="88" fill="#FFF994" fill-opacity="0.52" stroke="#FFE04A" stroke-width="2"/>
    <circle cx="96" cy="124" r="80" fill="none" stroke="#939947" stroke-width="1" stroke-dasharray="3 3" stroke-opacity="0.6"/>
    <!-- Exact extracted guava & flowers isotipo -->
    <image href="${isotipoDataUri}" x="10" y="40" width="172" height="168" preserveAspectRatio="xMidYMid meet"/>

    <!-- Brand Typography (preserving classic serif flared coral-red identity, refined spacing) -->
    <g transform="translate(198, 0)">
      <text x="0" y="34" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="10" fill="#666B2B" letter-spacing="2.2">COMITÁN · CHIAPAS · MÉXICO</text>

      <text x="0" y="90" font-family="DejaVu Serif, Georgia, Times New Roman, serif" font-weight="700" font-size="47" fill="#D93E30" letter-spacing="1.2">Rosayaba</text>

      <!-- Decorative gold rule -->
      <line x1="0" y1="103" x2="235" y2="103" stroke="#FFE04A" stroke-width="2.5"/>
      <circle cx="243" cy="103" r="3" fill="#E95543"/>

      <text x="0" y="128" font-family="DejaVu Serif, Georgia, serif" font-style="italic" font-weight="700" font-size="18" fill="#939947">¡Pura guayaba, puro sabor!</text>

      <rect x="0" y="144" width="276" height="30" rx="15" fill="#241C14"/>
      <text x="138" y="163" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="10.8" fill="#FFF994" letter-spacing="1">ADEREZO DE GUAYABA CON CHIPOTLE</text>

      <text x="0" y="201" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="12" fill="#241C14">CONT. NET. 40 ml <tspan fill="#666B2B" font-weight="400">(45 g aprox.)</tspan></text>
      <text x="0" y="220" font-family="DejaVu Sans, Arial, sans-serif" font-size="9.4" fill="#5A5246">100% Natural · Inspirado en Rosario Castellanos</text>
      <text x="0" y="236" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="9.4" fill="#E95543">HECHO EN MÉXICO · REGIÓN XV</text>
    </g>

    <!-- NOM-051 Compact Seal (top right corner, crisp & clear of all text) -->
    ${nom051MiniSeal(442, 8, 54)}
  </g>

  <!-- ==================== RIGHT PANEL: ORIGEN, LOTE Y CÓDIGO QR ==================== -->
  <g transform="translate(990, 32)">
    <g font-family="DejaVu Sans, Arial, sans-serif" fill="#241C14">
      <text x="0" y="14" font-weight="800" font-size="10.5" fill="#666B2B" letter-spacing="1.4">ORIGEN ARTESANAL</text>
      <text x="0" y="32" font-size="9.4">Elaborado en pequeños lotes con</text>
      <text x="0" y="45" font-size="9.4">guayaba de la Meseta Comiteca</text>
      <text x="0" y="58" font-size="9.4">Tojolabal, rescatando la tradición</text>
      <text x="0" y="71" font-size="9.4">gastronómica y apoyando a</text>
      <text x="0" y="84" font-size="9.4">productores locales de Chiapas.</text>

      <text x="0" y="108" font-weight="700" font-size="9.2" fill="#E95543">ELABORADO POR:</text>
      <text x="0" y="121" font-size="9">Rosayaba Artesanal S.P.R.</text>
      <text x="0" y="134" font-size="9">Comitán de Domínguez, Chiapas,</text>
      <text x="0" y="147" font-size="9">C.P. 30000, México.</text>

      <rect x="0" y="162" width="198" height="66" rx="6" fill="#F4ECDC" stroke="#939947" stroke-width="1"/>
      <text x="10" y="180" font-size="8.8" font-weight="700">LOTE: <tspan font-weight="400">RSY-2612-01</tspan></text>
      <text x="10" y="196" font-size="8.8" font-weight="700">CONS. PREF.: <tspan font-weight="400">Ver tapa / 15 días</tspan></text>
      <text x="10" y="214" font-size="8.2" fill="#666B2B" font-weight="700">www.rosayaba.vercel.app</text>
    </g>

    <!-- Real Scannable QR Box -->
    <g transform="translate(216, 16)">
      <rect x="0" y="0" width="166" height="206" rx="10" fill="#FFFFFF" stroke="#939947" stroke-width="1.4"/>
      <text x="83" y="20" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-weight="800" font-size="9.5" fill="#E95543" letter-spacing="0.8">ESCÁNEAME</text>
      <image href="${qrDataUri}" x="13" y="26" width="140" height="140"/>
      <text x="83" y="181" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="8.5" fill="#241C14">Historia, receta</text>
      <text x="83" y="194" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-size="8.2" fill="#666B2B">y Región XV</text>
    </g>
  </g>
</svg>`;

// =========================================================================
// 2. ETIQUETA FRONTAL VERTICAL — 25 mm × 35 mm (2.5 cm ancho × 3.5 cm alto)
// =========================================================================
const frontSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="25mm" height="35mm" viewBox="0 0 295 413">
  <defs>
    <radialGradient id="fHalo" cx="50%" cy="46%" r="52%">
      <stop offset="0%" stop-color="#FFF994" stop-opacity="0.85"/>
      <stop offset="65%" stop-color="#FFE04A" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FCF8EE" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="295" height="413" rx="14" fill="#FCF8EE"/>
  <rect width="295" height="413" rx="14" fill="url(#fHalo)"/>
  ${chiapasTrim(0, 295, "ftop")}
  ${chiapasTrim(403, 295, "fbot")}
  <rect x="8" y="15" width="279" height="383" rx="10" fill="none" stroke="#939947" stroke-width="1.8"/>
  <rect x="13" y="20" width="269" height="373" rx="7" fill="none" stroke="#E95543" stroke-width="0.9" stroke-opacity="0.5"/>

  <text x="147.5" y="42" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="9.5" fill="#666B2B" letter-spacing="2">COMITÁN · CHIAPAS</text>
  <text x="147.5" y="88" text-anchor="middle" font-family="DejaVu Serif, Georgia, serif" font-weight="700" font-size="44" fill="#D93E30" letter-spacing="1">Rosayaba</text>

  <!-- Medallion + Extracted Isotipo -->
  <circle cx="147.5" cy="186" r="78" fill="#FFFDF6" stroke="#FFE04A" stroke-width="2.2"/>
  <image href="${isotipoDataUri}" x="76" y="114" width="144" height="142" preserveAspectRatio="xMidYMid meet"/>

  <!-- NOM-051 compact seal -->
  ${nom051MiniSeal(222, 98, 48)}

  <text x="147.5" y="290" text-anchor="middle" font-family="DejaVu Serif, Georgia, serif" font-style="italic" font-weight="700" font-size="16.5" fill="#939947">¡Pura guayaba, puro sabor!</text>

  <rect x="26" y="303" width="243" height="28" rx="14" fill="#241C14"/>
  <text x="147.5" y="321" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="9.6" fill="#FFF994" letter-spacing="0.7">ADEREZO GUAYABA · CHIPOTLE</text>

  <text x="147.5" y="355" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-weight="800" font-size="12.5" fill="#241C14">CONT. NET. 40 ml</text>
  <text x="147.5" y="374" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-size="9" fill="#5A5246">100% Artesanal · Hecho en México</text>
</svg>`;

// =========================================================================
// 3. CONTRAETIQUETA VERTICAL — 25 mm × 35 mm (2.5 cm ancho × 3.5 cm alto)
// =========================================================================
const backSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="25mm" height="35mm" viewBox="0 0 295 413">
  <rect width="295" height="413" rx="14" fill="#FCF8EE"/>
  ${chiapasTrim(0, 295, "btop")}
  ${chiapasTrim(403, 295, "bbot")}
  <rect x="8" y="15" width="279" height="383" rx="10" fill="none" stroke="#939947" stroke-width="1.6"/>

  <g transform="translate(18, 25)" font-family="DejaVu Sans, Arial, sans-serif" fill="#241C14">
    <rect x="0" y="0" width="259" height="22" rx="4" fill="#241C14"/>
    <text x="129.5" y="15" text-anchor="middle" fill="#FFF994" font-weight="700" font-size="10" letter-spacing="0.6">DECLARACIÓN NUTRIMENTAL</text>
    <text x="4" y="34" font-size="8.3" font-weight="700">Por 100 ml  |  Envase (40 ml)</text>
    <line x1="0" y1="38" x2="259" y2="38" stroke="#241C14" stroke-width="1.1"/>

    <g font-size="8.6">
      <text x="4" y="50" font-weight="700">Energía</text><text x="255" y="50" text-anchor="end" font-weight="700">108 kcal (456 kJ) | 49 kcal</text>
      <text x="4" y="63">Proteínas / Grasas tot.</text><text x="255" y="63" text-anchor="end">1.4 g / 1.1 g</text>
      <text x="4" y="76">Grasas sat. / trans</text><text x="255" y="76" text-anchor="end">0.1 g / 0 mg</text>
      <text x="4" y="89">Hidratos de carbono</text><text x="255" y="89" text-anchor="end">23.2 g | 10.4 g</text>
      <text x="4" y="102">Azúcares / Añadidos</text><text x="255" y="102" text-anchor="end">19.6 g / 12.5 g</text>
      <text x="4" y="115">Fibra / Sodio</text><text x="255" y="115" text-anchor="end">3.2 g / 325 mg</text>
      <text x="4" y="128" font-weight="700" fill="#666B2B">Vitamina C natural</text><text x="255" y="128" text-anchor="end" font-weight="700" fill="#666B2B">135 mg | 61 mg</text>
    </g>
    <line x1="0" y1="135" x2="259" y2="135" stroke="#939947" stroke-width="1"/>

    <text x="0" y="150" font-weight="800" font-size="9.5" fill="#E95543">INGREDIENTES:</text>
    <text x="0" y="163" font-size="8.5">Guayaba fresca (59%), miel de abeja (15%),</text>
    <text x="0" y="175" font-size="8.5">mostaza (11%), jugo de limón (8%) y chile</text>
    <text x="0" y="187" font-size="8.5">chipotle adobado (7%).</text>

    <rect x="0" y="195" width="259" height="20" rx="4" fill="#FFF994" stroke="#E95543" stroke-width="0.9"/>
    <text x="129.5" y="208" text-anchor="middle" font-weight="800" font-size="8.6">CONTIENE: MOSTAZA · 2 SELLOS NOM-051</text>

    <text x="0" y="230" font-size="8.2">Sin conservadores. Refrigérese al abrir.</text>
    <text x="0" y="242" font-size="8.2">Rosayaba Artesanal · Comitán, Chiapas.</text>
    <text x="0" y="254" font-size="8.2" font-weight="700">Lote: RSY-2612-01 · Cons. Pref.: 15 días</text>

    <!-- Mini QR + Callout -->
    <g transform="translate(0, 265)">
      <rect x="0" y="0" width="96" height="96" rx="6" fill="#FFFFFF" stroke="#939947" stroke-width="1"/>
      <image href="${qrDataUri}" x="4" y="4" width="88" height="88"/>
      <text x="108" y="26" font-weight="800" font-size="9.5" fill="#E95543">VISITA NUESTRA WEB</text>
      <text x="108" y="42" font-size="8.5">Conoce la historia de</text>
      <text x="108" y="54" font-size="8.5">Rosayaba, nuestra receta</text>
      <text x="108" y="66" font-size="8.5">y la Región XV de Chiapas.</text>
      <text x="108" y="84" font-size="8" font-weight="700" fill="#666B2B">rosayaba.vercel.app</text>
    </g>
  </g>
</svg>`;

// Save individual SVGs & 300 DPI PNGs
fs.writeFileSync(path.join(brandDir, "etiqueta-envolvente-40ml.svg"), wrapSvg);
fs.writeFileSync(path.join(brandDir, "etiqueta-frontal-2.5cm.svg"), frontSvg);
fs.writeFileSync(path.join(brandDir, "contraetiqueta-2.5cm.svg"), backSvg);

const wrapPng = await sharp(Buffer.from(wrapSvg), { density: 300 })
  .resize(1394, 295)
  .png()
  .toBuffer();
fs.writeFileSync(path.join(brandDir, "etiqueta-envolvente-40ml.png"), wrapPng);
fs.writeFileSync(path.join(exportsDir, "etiqueta-envolvente-40ml-300dpi.png"), wrapPng);

const frontPng = await sharp(Buffer.from(frontSvg), { density: 300 })
  .resize(295, 413)
  .png()
  .toBuffer();
fs.writeFileSync(path.join(brandDir, "etiqueta-frontal-2.5cm.png"), frontPng);
fs.writeFileSync(path.join(exportsDir, "etiqueta-frontal-2.5cm-300dpi.png"), frontPng);

const backPng = await sharp(Buffer.from(backSvg), { density: 300 })
  .resize(295, 413)
  .png()
  .toBuffer();
fs.writeFileSync(path.join(brandDir, "contraetiqueta-2.5cm.png"), backPng);
fs.writeFileSync(path.join(exportsDir, "contraetiqueta-2.5cm-300dpi.png"), backPng);

// =========================================================================
// 4. HOJA IMPRIMIBLE CARTA 1:1 (215.9 mm × 279.4 mm @ 300 DPI = 2550 × 3300 px)
//    Includes 7 wraparound labels (11.8 × 2.5 cm) + 8 front/back pairs (2.5 × 3.5 cm)
// =========================================================================
const composites = [];
// Column 1 (left): 8 wraparound labels (1394 × 295 px each)
for (let r = 0; r < 8; r++) {
  composites.push({
    input: wrapPng,
    left: 90,
    top: 130 + r * 355,
  });
}
// Right side: 6 pairs of vertical 2.5 × 3.5 cm front & back labels
for (let r = 0; r < 6; r++) {
  composites.push({
    input: frontPng,
    left: 1620,
    top: 130 + r * 470,
  });
  composites.push({
    input: backPng,
    left: 1965,
    top: 130 + r * 470,
  });
}

const sheetHeaderSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="2550" height="3300">
  <rect width="2550" height="3300" fill="#FFFFFF"/>
  <text x="90" y="82" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="30" fill="#241C14">ROSAYABA · Hoja Imprimible 1:1 a 300 DPI (Papel Adhesivo Tamaño Carta · Frasco 40 ml)</text>
  <text x="90" y="114" font-family="DejaVu Sans, Arial, sans-serif" font-size="22" fill="#666B2B">Izquierda: 8 etiquetas envolventes (11.8 × 2.5 cm)  |  Derecha: 6 juegos frente + contraetiqueta (2.5 × 3.5 cm c/u)</text>
</svg>`;

const sheetPng = await sharp(Buffer.from(sheetHeaderSvg))
  .composite(composites)
  .png()
  .toBuffer();

fs.writeFileSync(
  path.join(exportsDir, "hoja-etiquetas-rosayaba-carta-300dpi.png"),
  sheetPng,
);

console.log("All Rosayaba NOM-051 labels + 300 DPI print sheet generated successfully!");
