import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          background: "linear-gradient(135deg, #071A1A 0%, #0D5C5B 65%, #1E8C84 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 22,
            color: "#9CE3DA",
            marginBottom: 18,
            fontWeight: 700,
            letterSpacing: "0.08em",
          }}
        >
          PATNA, BIHAR • 4-IN-1 MOBILITY APP
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: 24,
          }}
        >
          {siteConfig.name}
        </div>
        <div
          style={{
            fontSize: 30,
            color: "#E8F6F4",
            maxWidth: 960,
            lineHeight: 1.4,
          }}
        >
          Cab Booking, Smart Parking, Logistics &amp; Mechanic Services in Patna.
        </div>
      </div>
    ),
    { ...size }
  );
}
