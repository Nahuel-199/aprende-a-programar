import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter-tight/300.css";
import "@fontsource/inter-tight/600.css";
import "@fontsource/inter-tight/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/600.css";
import "./legacy.css";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const description =
  "Aprendé a programar desde cero, en español, con escenas 3D, simuladores y ejercicios que se corrigen solos. Curso de Python con 16 clases, desde lo básico hasta objetos.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} · Cursos interactivos desde cero`, template: `%s · ${SITE_NAME}` },
  description,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: SITE_NAME,
    title: "Aprendé a programar, un lenguaje a la vez",
    description:
      "Curso interactivo de Python desde cero hasta objetos: 16 clases con escenas 3D, simuladores y ejercicios que se corrigen solos, en el navegador.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Aprendé a programar, un lenguaje a la vez: Python disponible, JavaScript y TypeScript próximamente",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#1a0f1f", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
