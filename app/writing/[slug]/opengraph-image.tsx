import { ImageResponse } from "next/og";
import { getOgFonts } from "../../lib/og-fonts";
import { getAllPosts, getPostBySlug } from "../../lib/writing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Article by Ryan J. Richards";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function OGImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  const title = post?.title ?? "Writing & Field Notes";
  const subtitle =
    post?.subtitle ??
    "Enterprise Code Intelligence, MCP, and Production Web Engineering";
  const readingTime = post?.readingTime ?? "5 min read";
  const tags = post?.tags.join(" · ") ?? "Code Intelligence · MCP";

  return new ImageResponse(
    <div
      style={{
        background: "#0a241b",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "68px 84px",
        fontFamily: "Geist",
      }}
    >
      {/* Top eyebrow row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 5,
              background: "#c2955e",
              borderRadius: 3,
            }}
          />
          <span
            style={{
              color: "#e2c79d",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "3px",
            }}
          >
            FIELD NOTES · RYANJRICHARDS.IO
          </span>
        </div>
        <span style={{ color: "#cde4d8", fontSize: 20, fontWeight: 500 }}>
          {readingTime}
        </span>
      </div>

      {/* Main title & subtitle */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
          marginTop: 12,
          marginBottom: 12,
        }}
      >
        <div
          style={{
            fontFamily: "Newsreader",
            fontSize: 52,
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.15,
            letterSpacing: "-1px",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 25,
            color: "#f0e1c8",
            lineHeight: 1.4,
            fontWeight: 500,
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* Footer row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          paddingTop: 24,
          borderTop: "1px solid rgba(194, 149, 94, 0.3)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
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
          <span style={{ color: "#ffffff", fontSize: 22, fontWeight: 700 }}>
            Ryan J. Richards · CoreStory
          </span>
        </div>
        <span style={{ color: "#e2c79d", fontSize: 20, fontWeight: 500 }}>
          {tags}
        </span>
      </div>
    </div>,
    { ...size, fonts: getOgFonts() }
  );
}
