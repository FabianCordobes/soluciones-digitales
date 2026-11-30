import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Estrategia, comunicación y tecnología | Estudio digital",
  description:
    "Integramos estrategia, comunicación, desarrollo digital y automatización para convertir ideas y procesos en experiencias y herramientas que impulsan negocios.",
  applicationName: "Estudio digital",
  openGraph: {
    title: "Estrategia, comunicación y tecnología",
    description:
      "Un equipo multidisciplinario para diseñar, desarrollar y conectar soluciones digitales.",
    type: "website",
    locale: "es_AR",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090b12",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}