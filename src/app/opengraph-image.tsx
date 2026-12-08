import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { BUSINESS } from "@/lib/constants";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const logoPath = path.join(process.cwd(), "public", "logo.jpg");
  const logoBase64 = fs.readFileSync(logoPath).toString("base64");
  const logoSrc = `data:image/jpeg;base64,${logoBase64}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background:
            "radial-gradient(ellipse 80% 80% at 50% 30%, rgba(0,198,255,0.22), transparent 70%), linear-gradient(180deg, #060911 0%, #0B101D 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 180,
            height: 180,
            borderRadius: "50%",
            overflow: "hidden",
            marginBottom: 32,
            boxShadow: "0 0 48px rgba(0,198,255,0.45)",
          }}
        >
          <img src={logoSrc} width={180} height={180} alt="" style={{ objectFit: "cover" }} />
        </div>
        <div style={{ fontSize: 72, fontWeight: 800, color: "#ffffff" }}>{BUSINESS.name}</div>
        <div style={{ display: "flex", fontSize: 30, color: "#67e8f9", marginTop: 16 }}>
          {`Taxi Vaulx-en-Velin · Licence Lyon ${BUSINESS.license}`}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#94a3b8", marginTop: 8 }}>
          CPAM · Gares de Lyon · Aéroport Saint-Exupéry · 24h/24
        </div>
      </div>
    ),
    { ...size }
  );
}
