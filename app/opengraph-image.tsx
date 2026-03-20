import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    <div
      style={{
        background: "#0f172a",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "80px 96px",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        style={{
          width: 72,
          height: 6,
          background: "#1d4ed8",
          marginBottom: 48,
          borderRadius: 3,
        }}
      />
      <div
        style={{
          fontSize: 80,
          fontWeight: 700,
          color: "white",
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
          color: "#94a3b8",
          marginBottom: 56,
          fontWeight: 400,
        }}
      >
        Enterprise Sales Engineer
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
            background: "#1d4ed8",
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            fontWeight: 700,
            color: "white",
          }}
        >
          RR
        </div>
        <span style={{ color: "#475569", fontSize: 28 }}>Greater Cleveland, Ohio</span>
      </div>
    </div>,
    { ...size }
  );
}
