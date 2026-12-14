import { ImageResponse } from "next/og";
import { getOgFonts } from "./lib/og-fonts";

export const alt = "Ryan J. Richards | Enterprise Account Executive at CoreStory";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    <div
      style={{
        background: "#0a241b",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "80px 96px",
        fontFamily: "Geist",
      }}
    >
      <div
        style={{
          width: 72,
          height: 6,
          background: "#c2955e",
          marginBottom: 48,
          borderRadius: 3,
        }}
      />
      <div
        style={{
          fontFamily: "Newsreader",
          fontSize: 84,
          fontWeight: 700,
          color: "#ffffff",
          lineHeight: 1.05,
          marginBottom: 24,
          letterSpacing: "-2px",
        }}
      >
        Ryan J. Richards
      </div>
      <div
        style={{
          fontSize: 40,
          color: "#f0e1c8",
          marginBottom: 56,
          fontWeight: 500,
        }}
      >
        Enterprise Account Executive · CoreStory
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            background: "#c2955e",
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            fontWeight: 700,
            color: "#061812",
          }}
        >
          RR
        </div>
        <span style={{ color: "#e2c79d", fontSize: 28, fontWeight: 500 }}>
          Greater Cleveland, Ohio
        </span>
      </div>
    </div>,
    { ...size, fonts: getOgFonts() }
  );
}
