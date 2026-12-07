import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";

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
          justifyContent: "space-between",
          backgroundColor: "#FFF5E6",
          color: "#202020",
          padding: "64px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "#FF7A30",
            }}
          >
            {siteConfig.siteName}
          </span>
          <span
            style={{
              fontSize: 22,
              padding: "8px 20px",
              borderRadius: 999,
              backgroundColor: "#202020",
              color: "#FFF5E6",
            }}
          >
            Graphic Design Portfolio
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 88,
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: -3,
            }}
          >
            GOOD DESIGN.
          </div>
          <div
            style={{
              fontSize: 88,
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: -3,
              color: "#FF7A30",
            }}
          >
            GOOD COMPANY.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #E8DCCB",
            paddingTop: 24,
            fontSize: 26,
          }}
        >
          <span>{siteConfig.tagline}</span>
          <span style={{ color: "#FF7A30", fontWeight: 700 }}>
            6 Interactive Shelter Rooms →
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
