import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FITFORGE",
    short_name: "FITFORGE",
    description: "Tu entrenamiento. Tu progreso. Tu fuerza.",
    start_url: "/",
    display: "standalone",
    background_color: "#080B0A",
    theme_color: "#080B0A",
    lang: "es",
    icons: [
      { src: "/icon-192.svg", sizes: "192x192", type: "image/svg+xml", purpose: "any" },
      { src: "/icon-512.svg", sizes: "512x512", type: "image/svg+xml", purpose: "any" }
    ]
  };
}
