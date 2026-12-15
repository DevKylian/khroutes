import type { MetadataRoute } from "next";
import { SITE } from "@/lib/links";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "khroutes: getting around Cambodia",
    short_name: SITE.name,
    description: SITE.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#FFFFFF",
    lang: "en",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "360x360", type: "image/png" },
      { src: "/logo/khroutes-mark-512.png", sizes: "1024x1024", type: "image/png", purpose: "any" },
    ],
  };
}
