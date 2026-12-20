import { OG_SIZE, renderHubCard } from "../lib/og-card";

export const alt = "How ryanjrichards.io is built and instrumented like a production service";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OGImage() {
  return renderHubCard({
    eyebrow: "ARCHITECTURE",
    title: "A personal site instrumented like a production service",
    rows: [
      { text: "Next.js 16 · React 19 · self-hosted Docker behind Cloudflare" },
      { text: "Datadog APM, RUM, AppSec/SCA and Software Catalog" },
      { text: "Indexed by a CoreStory v3 knowledge graph" },
      { text: "100×4 Lighthouse scores" },
    ],
    path: "/architecture",
  });
}
