import { ImageResponse } from "next/og";
import { getOgFonts } from "./lib/og-fonts";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        background: "linear-gradient(135deg, #144332 0%, #071e16 100%)",
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 12,
        borderRadius: 40,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          border: "4px solid rgba(194, 149, 94, 0.75)",
          borderRadius: 30,
        }}
      >
        <span
          style={{
            fontFamily: "Newsreader",
            fontWeight: 700,
            color: "#faf6ef",
            fontSize: 92,
            lineHeight: 0.9,
            letterSpacing: "-3px",
          }}
        >
          RR
        </span>
        <div
          style={{
            width: 44,
            height: 5,
            background: "#c2955e",
            borderRadius: 3,
            marginTop: 10,
          }}
        />
      </div>
    </div>,
    { ...size, fonts: getOgFonts() }
  );
}
