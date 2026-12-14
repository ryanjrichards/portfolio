import { ImageResponse } from "next/og";
import { getOgFonts } from "./lib/og-fonts";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        background: "linear-gradient(135deg, #144332 0%, #071e16 100%)",
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 6,
        borderRadius: 22,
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
          border: "2.5px solid rgba(194, 149, 94, 0.75)",
          borderRadius: 17,
        }}
      >
        <span
          style={{
            fontFamily: "Newsreader",
            fontWeight: 700,
            color: "#faf6ef",
            fontSize: 48,
            lineHeight: 0.9,
            letterSpacing: "-2px",
          }}
        >
          RR
        </span>
        <div
          style={{
            width: 24,
            height: 3,
            background: "#c2955e",
            borderRadius: 2,
            marginTop: 5,
          }}
        />
      </div>
    </div>,
    { ...size, fonts: getOgFonts() }
  );
}
