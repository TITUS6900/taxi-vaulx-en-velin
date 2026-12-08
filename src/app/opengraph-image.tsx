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
          background: "linear-gradient(135deg, #050811 0%, #0052D4 55%, #00C6FF 100%)",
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
            boxShadow: "0 8px 32px rgba(0,136,255,0.45)",
          }}
        >
          <img src={logoSrc} width={180} height={180} alt="" style={{ objectFit: "cover" }} />
        </div>
        <div style={{ fontSize: 72, fontWeight: 800, color: "#ffffff" }}>{BUSINESS.name}</div>
        <div style={{ display: "flex", fontSize: 30, color: "#e0f2fe", marginTop: 16 }}>
          {`Taxi Vaulx-en-Velin · Licence Lyon ${BUSINESS.license}`}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#e0f2fe", marginTop: 8 }}>
          CPAM · Gares de Lyon · Aéroport Saint-Exupéry · 24h/24
        </div>
      </div>
    ),
    { ...size }
  );
}
