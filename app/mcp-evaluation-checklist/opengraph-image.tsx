import { CHECKLIST_TITLE, checklistSections } from "../lib/checklist";
import { OG_SIZE, renderHubCard } from "../lib/og-card";

export const alt = `${CHECKLIST_TITLE}: free, one page, no sign-up`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OGImage() {
  return renderHubCard({
    eyebrow: "FREE CHECKLIST · NO SIGN-UP",
    title: CHECKLIST_TITLE,
    // Section titles read "1. Measure the bottleneck first"; the number becomes the row's value.
    rows: checklistSections.map((section) => {
      const [number, ...rest] = section.title.split(" ");
      return { value: number.replace(".", ""), text: rest.join(" ") };
    }),
    path: "/mcp-evaluation-checklist",
  });
}
