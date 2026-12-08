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
    background_color: "#060911",
    theme_color: "#060911",
    lang: "fr",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
