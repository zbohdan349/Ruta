import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Inter with Cyrillic so Ukrainian menu text renders in the design font.
const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Ruta", template: "%s · Ruta" },
  description: "Restaurant web app skeleton for Ruta",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={inter.variable}><body>{children}</body></html>;
}
