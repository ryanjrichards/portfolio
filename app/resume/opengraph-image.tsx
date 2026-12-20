import { OG_SIZE, renderHubCard } from "../lib/og-card";
import { resumeHighlights } from "../lib/resume-highlights";

export const alt = "Resume of Ryan J. Richards, Enterprise Account Executive at CoreStory";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OGImage() {
  return renderHubCard({
    eyebrow: "RESUME",
    title: "Ryan J. Richards, Enterprise Account Executive at CoreStory",
    rows: resumeHighlights.map((item) => ({ value: item.value, text: `${item.label} · ${item.company}` })),
    path: "/resume",
  });
}
