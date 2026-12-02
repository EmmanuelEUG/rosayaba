import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rosayaba · ¡Pura guayaba, puro sabor! · Aderezo Artesanal de Chiapas",
  description:
    "Aderezo artesanal de guayaba con chipotle elaborado en Comitán de Domínguez, Chiapas (Región XV). Historia, misión, visión, receta natural, etiqueta NOM-051 y herencia de Rosario Castellanos.",
  openGraph: {
    title: "Rosayaba · Aderezo Artesanal de Guayaba con Chipotle",
    description:
      "¡Pura guayaba, puro sabor! Descubre el aderezo natural de Comitán, Chiapas que rescata la gastronomía comiteca y apoya a productores locales.",
    locale: "es_MX",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#241C14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="bg-[#FCF8EE] text-[#241C14] font-sans antialiased selection:bg-[#FFE04A]/55 selection:text-[#241C14]">
        {children}
      </body>
    </html>
  );
}
