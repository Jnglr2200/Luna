import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luna — Quince noches, un secreto",
  description:
    "Quince cartas nocturnas, una por cada noche del 17 al 31 de diciembre.",
  applicationName: "Luna",
  keywords: ["Luna", "cartas", "romanticismo oscuro", "calendario de adviento"],
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/images/luna-mark.svg",
    apple: "/apple-touch-icon.png"
  },
  appleWebApp: {
    capable: true,
    title: "Luna",
    statusBarStyle: "black-translucent"
  },
  openGraph: {
    title: "Luna — Quince noches, un secreto",
    description: "Una carta nueva se revela cada medianoche, del 17 al 31 de diciembre.",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#08050d",
  colorScheme: "dark"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
