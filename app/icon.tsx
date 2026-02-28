import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        background: "#1d4ed8",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "8px",
      }}
    >
      <span style={{ color: "white", fontSize: 11, fontWeight: 700, letterSpacing: "-0.5px" }}>
        RJR
      </span>
    </div>,
    { ...size }
  );
}
