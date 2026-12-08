import { ImageResponse } from "next/og";
import { BRAND_NAME } from "@/lib/config";

export const alt = `${BRAND_NAME} — Markanıza uygun UGC üreticiyi bulun`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f4efe6",
          color: "#1c1814",
          padding: 72,
        }}
      >
        <div style={{ fontSize: 44, color: "#2f4a3a" }}>{BRAND_NAME}</div>
        <div style={{ fontSize: 84, lineHeight: 1.05, display: "flex", flexDirection: "column" }}>
          <span>Markanıza uygun</span>
          <span style={{ color: "#2f4a3a" }}>UGC üreticiyi bulun.</span>
        </div>
        <div style={{ fontSize: 32, color: "#6b6258" }}>
          Niş, platform ve bütçeye göre puanlanmış eşleşme
        </div>
      </div>
    ),
    size
  );
}
