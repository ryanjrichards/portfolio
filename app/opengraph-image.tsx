import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { BrandMarkSvg } from "./lib/brand-mark";
import { getOgFonts } from "./lib/og-fonts";

export const alt = "Ryan J. Richards | Enterprise Account Executive at CoreStory";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

let cachedProfileDataUri: string | null = null;

function getProfileDataUri(): string {
  if (cachedProfileDataUri) return cachedProfileDataUri;
  const imgBuffer = readFileSync(path.join(process.cwd(), "public", "profile.jpg"));
  cachedProfileDataUri = `data:image/jpeg;base64,${imgBuffer.toString("base64")}`;
  return cachedProfileDataUri;
}

export default function OGImage() {
  const profileSrc = getProfileDataUri();

  return new ImageResponse(
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#061812",
        backgroundImage: "linear-gradient(135deg, #061812 0%, #0a241b 55%, #0e3225 100%)",
        fontFamily: "Geist",
        overflow: "hidden",
      }}
    >
      {/* Subtle top-right radial tan ambient glow */}
      <div
        style={{
          position: "absolute",
          top: -120,
          right: -80,
          width: 620,
          height: 620,
          borderRadius: 9999,
          backgroundImage:
            "radial-gradient(circle, rgba(194,149,94,0.18) 0%, transparent 70%)",
          display: "flex",
        }}
      />

      {/* Crisp inner hairline frame */}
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

      {/* Main Business-Card Two-Column Container */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          padding: "64px 72px",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 56,
        }}
      >
        {/* Left Column */}
        <div
          style={{
            flex: 1,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Top Accent Bar */}
          <div
            style={{
              width: 56,
              height: 4,
              background: "#c2955e",
              borderRadius: 2,
              display: "flex",
            }}
          />

          {/* Center Business-Card Block */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontFamily: "Newsreader",
                fontSize: 78,
                fontWeight: 700,
                color: "#ffffff",
                lineHeight: 1.04,
                letterSpacing: "-1.5px",
                marginBottom: 22,
              }}
            >
              Ryan J. Richards
            </div>

            <div
              style={{
                fontSize: 34,
                fontWeight: 500,
                color: "#faf6ef",
                lineHeight: 1.25,
                marginBottom: 10,
              }}
            >
              Enterprise Account Executive
            </div>

            <div
              style={{
                fontSize: 34,
                fontWeight: 700,
                color: "#d4b488",
                lineHeight: 1.2,
              }}
            >
              CoreStory
            </div>
          </div>

          {/* Bottom Brand Row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              paddingTop: 26,
              borderTop: "1px solid rgba(212,180,136,0.22)",
            }}
          >
            <div
              style={{
                display: "flex",
                borderRadius: 11,
                border: "1.5px solid rgba(212,180,136,0.5)",
                overflow: "hidden",
              }}
            >
              <BrandMarkSvg size={48} />
            </div>
            <span
              style={{
                fontSize: 26,
                fontWeight: 700,
                color: "#ffffff",
                letterSpacing: "-0.3px",
              }}
            >
              ryanjrichards.io
            </span>
          </div>
        </div>

        {/* Right Column — Larger Framed Portrait */}
        <div
          style={{
            position: "relative",
            width: 392,
            height: 392,
            display: "flex",
            flexShrink: 0,
          }}
        >
          {/* Offset tan hairline frame behind */}
          <div
            style={{
              position: "absolute",
              top: 16,
              left: 16,
              width: 376,
              height: 376,
              borderRadius: 26,
              border: "1.5px solid rgba(194,149,94,0.45)",
              display: "flex",
            }}
          />

          {/* Main portrait box */}
          <div
            style={{
              position: "relative",
              width: 376,
              height: 376,
              borderRadius: 26,
              overflow: "hidden",
              display: "flex",
              border: "2px solid rgba(212,180,136,0.65)",
              boxShadow: "0 24px 48px rgba(0,0,0,0.48)",
            }}
          >
            <img
              src={profileSrc}
              width={376}
              height={376}
              alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      </div>
    </div>,
    { ...size, fonts: getOgFonts() }
  );
}
