import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "FITFORGE", short_name: "FITFORGE", start_url: "/", display: "standalone", background_color: "#000000", theme_color: "#000000", lang: "es",
    icons: [192, 512].map(s => ({ src: `/icon-${s}.png`, sizes: `${s}x${s}`, type: "image/png" })) };
}
