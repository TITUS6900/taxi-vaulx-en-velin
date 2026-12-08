import type { MetadataRoute } from "next";
import { BUSINESS } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BUSINESS.name} — Taxi Vaulx-en-Velin`,
    short_name: BUSINESS.name,
    description:
      "Réservez votre taxi à Vaulx-en-Velin : transport médical CPAM, gares de Lyon et aéroport Lyon-Saint Exupéry, 24h/24 et 7j/7.",
    start_url: "/",
    display: "standalone",
    background_color: "#050811",
    theme_color: "#050811",
    lang: "fr",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/logo.jpg",
        sizes: "1671x941",
        type: "image/jpeg",
        purpose: "maskable",
      },
    ],
  };
}
