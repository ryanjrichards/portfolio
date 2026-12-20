import { ImageResponse } from "next/og";
import { getOgFonts } from "./og-fonts";

export const OG_SIZE = { width: 1200, height: 630 };

type HubCard = {
  /** Small caps line above the title, e.g. "ENTERPRISE USE CASES". */
  eyebrow: string;
  title: string;
  /** Up to four short rows: what a reader gets from the page. */
  rows: { value?: string; text: string }[];
  /** Path shown in the footer, e.g. "/use-cases". */
  path: string;
};

/** The preview card for a hub page, in the same frame and colors as the site-wide and /about cards. */
export function renderHubCard({ eyebrow, title, rows, path }: HubCard) {
  // Wide enough for the longest value ("426%"), and no wider for single digits.
  const valueWidth = Math.max(0, ...rows.map((row) => row.value?.length ?? 0)) * 19 + 28;
  return new ImageResponse(
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        backgroundImage: "linear-gradient(135deg, #061812 0%, #0a241b 55%, #0e3225 100%)",
        fontFamily: "Geist",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          right: 20,
          bottom: 20,
          borderRadius: 20,
          border: "1px solid rgba(212,180,136,0.22)",
          display: "flex",
        }}
      />
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: "60px 76px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 56, height: 5, background: "#c2955e", borderRadius: 3 }} />
          <span style={{ color: "#e2c79d", fontSize: 20, fontWeight: 700, letterSpacing: "3px" }}>{eyebrow}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Newsreader",
              fontSize: title.length > 40 ? 58 : 68,
              fontWeight: 700,
              color: "#ffffff",
              lineHeight: 1.08,
              letterSpacing: "-1.2px",
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {rows.slice(0, 4).map((row) => (
              <div key={row.text} style={{ display: "flex", alignItems: row.value ? "baseline" : "center", gap: 16 }}>
                {row.value ? (
                  <span style={{ display: "flex", minWidth: valueWidth, color: "#d4b488", fontSize: 30, fontWeight: 700 }}>
                    {row.value}
                  </span>
                ) : (
                  <span style={{ display: "flex", width: 10, height: 10, borderRadius: 5, background: "#c2955e" }} />
                )}
                <span style={{ display: "flex", color: "#cde4d8", fontSize: 26, fontWeight: 500 }}>{row.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 20,
            borderTop: "1px solid rgba(194, 149, 94, 0.3)",
          }}
        >
          <span style={{ color: "#ffffff", fontSize: 22, fontWeight: 700 }}>Ryan J. Richards · CoreStory</span>
          <span style={{ color: "#e2c79d", fontSize: 20, fontWeight: 500 }}>ryanjrichards.io{path}</span>
        </div>
      </div>
    </div>,
    { ...OG_SIZE, fonts: getOgFonts() }
  );
}
