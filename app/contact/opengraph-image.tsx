import { OG_SIZE, renderHubCard } from "../lib/og-card";

export const alt = "Contact Ryan J. Richards: email, book a call, or use the press kit";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OGImage() {
  return renderHubCard({
    eyebrow: "CONTACT",
    title: "Let's compare notes on legacy code and AI coding",
    rows: [
      { text: "ryan@ryanjrichards.io" },
      { text: "Book a 15-minute call" },
      { text: "Press kit: headshot and a short bio to quote" },
      { text: "Not ready to talk? Free MCP evaluation checklist" },
    ],
    path: "/contact",
  });
}
