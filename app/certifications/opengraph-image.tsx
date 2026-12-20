import { certifications } from "../lib/certifications";
import { OG_SIZE, renderHubCard } from "../lib/og-card";

export const alt = "Verified certifications of Ryan J. Richards across cloud, AI and MCP, and observability";
export const size = OG_SIZE;
export const contentType = "image/png";

/** Issuers by number of credentials, most first. */
function issuerCounts() {
  const counts = new Map<string, number>();
  for (const cert of certifications) counts.set(cert.issuer, (counts.get(cert.issuer) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1]);
}

export default function OGImage() {
  const issuers = issuerCounts();
  const top = issuers.slice(0, 3);
  const rest = issuers.slice(3);
  return renderHubCard({
    eyebrow: "VERIFIED CREDENTIALS",
    title: `${certifications.length} certifications across cloud, AI & MCP, and observability`,
    rows: [
      ...top.map(([issuer, count]) => ({ value: String(count), text: issuer })),
      ...(rest.length
        ? [
            rest.every(([, count]) => count === 1)
              ? { value: "1", text: `each: ${rest.map(([issuer]) => issuer).join(" · ")}` }
              : { value: String(rest.reduce((sum, [, count]) => sum + count, 0)), text: rest.map(([issuer]) => issuer).join(" · ") },
          ]
        : []),
    ],
    path: "/certifications",
  });
}
