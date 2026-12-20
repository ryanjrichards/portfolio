import { OG_SIZE, renderHubCard } from "../lib/og-card";
import { engagementScenarios } from "../lib/use-cases";

export const alt = "Enterprise use cases: legacy modernization, AI coding at scale, M&A handovers, and business rules to tests";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OGImage() {
  return renderHubCard({
    eyebrow: "ENTERPRISE USE CASES",
    title: "When codebases outgrow tribal knowledge",
    rows: engagementScenarios.map((scenario) => ({ text: `${scenario.context}: ${scenario.outcome.headline}` })),
    path: "/use-cases",
  });
}
