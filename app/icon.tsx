import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        background: "#0e3225",
        border: "2px solid #c2955e",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "8px",
      }}
    >
      <span style={{ color: "#faf6ef", fontSize: 10, fontWeight: 700, letterSpacing: "-0.5px" }}>
        RJR
      </span>
    </div>,
    { ...size }
  );
}
