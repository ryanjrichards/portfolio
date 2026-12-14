import { ImageResponse } from "next/og";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        background: "#0e3225",
        border: "6px solid #c2955e",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "24px",
      }}
    >
      <span style={{ color: "#faf6ef", fontSize: 30, fontWeight: 700, letterSpacing: "-1.5px" }}>
        RJR
      </span>
    </div>,
    { ...size }
  );
}
