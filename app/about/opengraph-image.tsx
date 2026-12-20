import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getOgFonts } from "../lib/og-fonts";
import { countryCount, placeCount, placeGroups, vehicleGroups } from "../lib/interests";

export const alt = "Places & interests: where Ryan J. Richards has lived, and his cars and motorcycles";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The vehicle photos, inlined: ImageResponse renders at build time and can't fetch /public. */
function photoDataUri(publicPath: string): string {
  const file = readFileSync(path.join(process.cwd(), "public", publicPath));
  return `data:image/jpeg;base64,${file.toString("base64")}`;
}

/** Countries in the order the page lists them, e.g. "United States · United Kingdom · Malaysia · China · Singapore". */
function countryList(): string {
  const countries = placeGroups.flatMap((group) =>
    group.label === "United States" ? ["United States"] : group.places.map((p) => p.region)
  );
  return [...new Set(countries)].join(" · ");
}

export default function OGImage() {
  const current = vehicleGroups.find((g) => g.id === "current")?.vehicles ?? [];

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
      {/* Hairline frame, as on the site-wide card */}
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
          padding: "64px 72px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 48,
        }}
      >
        {/* Text column */}
        <div style={{ display: "flex", flexDirection: "column", width: 560, height: "100%", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 56, height: 5, background: "#c2955e", borderRadius: 3 }} />
            <span style={{ color: "#e2c79d", fontSize: 20, fontWeight: 700, letterSpacing: "3px" }}>
              BEYOND WORK
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div
              style={{
                display: "flex",
                fontFamily: "Newsreader",
                fontSize: 76,
                fontWeight: 700,
                color: "#ffffff",
                lineHeight: 1.05,
                letterSpacing: "-1.5px",
              }}
            >
              Places &amp;&nbsp;<span style={{ color: "#d4b488" }}>interests</span>
            </div>
            <div style={{ display: "flex", fontSize: 30, fontWeight: 700, color: "#f0e1c8" }}>
              {placeCount} places · {countryCount} countries
            </div>
            <div style={{ display: "flex", fontSize: 24, fontWeight: 500, color: "#cde4d8", lineHeight: 1.4 }}>
              {countryList()}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: 22,
              borderTop: "1px solid rgba(194, 149, 94, 0.3)",
            }}
          >
            <span style={{ color: "#ffffff", fontSize: 22, fontWeight: 700 }}>Ryan J. Richards</span>
            <span style={{ color: "#e2c79d", fontSize: 20, fontWeight: 500 }}>ryanjrichards.io/about</span>
          </div>
        </div>

        {/* Photos of the current garage */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {current.slice(0, 2).map((vehicle) => (
            <div
              key={vehicle.name}
              style={{
                position: "relative",
                display: "flex",
                width: 440,
                height: 236,
                borderRadius: 16,
                overflow: "hidden",
                border: "1px solid rgba(212,180,136,0.35)",
              }}
            >
              <img
                src={photoDataUri(vehicle.image)}
                alt=""
                width={440}
                height={236}
                style={{ objectFit: "cover", width: 440, height: 236 }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 14,
                  bottom: 14,
                  display: "flex",
                  padding: "6px 12px",
                  borderRadius: 8,
                  background: "rgba(6, 24, 18, 0.82)",
                  color: "#faf6ef",
                  fontSize: 18,
                  fontWeight: 700,
                }}
              >
                {[vehicle.year, vehicle.name, vehicle.trim].filter(Boolean).join(" ")}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>,
    { ...size, fonts: getOgFonts() }
  );
}
