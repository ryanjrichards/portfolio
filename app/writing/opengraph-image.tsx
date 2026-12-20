import { OG_SIZE, renderHubCard } from "../lib/og-card";
import { externalWriting, getAllPosts } from "../lib/writing";

export const alt = "Writing by Ryan J. Richards on code intelligence, MCP, and enterprise AI";
export const size = OG_SIZE;
export const contentType = "image/png";

/** Post titles run long; the card keeps each to one line. */
const shorten = (title: string, max = 64) => (title.length > max ? `${title.slice(0, max - 1).trimEnd()}…` : title);

export default function OGImage() {
  const cited = externalWriting.filter((item) => item.citedBy?.length).length;
  return renderHubCard({
    eyebrow: "WRITING & FIELD NOTES",
    title: "Code intelligence, MCP, and enterprise AI",
    rows: [
      ...getAllPosts()
        .slice(0, 3)
        .map((post) => ({ text: shorten(post.title) })),
      {
        text: `Plus ${externalWriting.length} articles published by Appen${cited ? `, ${cited} cited on arXiv` : ""}`,
      },
    ],
    path: "/writing",
  });
}
