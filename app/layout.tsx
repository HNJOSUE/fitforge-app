import "@fontsource/barlow/400.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow-condensed/700-italic.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import Nav from "@/components/Nav";
import Pwa from "@/components/Pwa";
export const metadata: Metadata = { title: "FITFORGE", description: "Entrenamiento personal" };
export const viewport: Viewport = { themeColor: "#000000", viewportFit: "cover" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="es"><body>
    <main className="mx-auto max-w-xl px-5 pt-[calc(2rem+env(safe-area-inset-top))] pb-32">{children}</main>
    <Nav /><Pwa /></body></html>);
}
