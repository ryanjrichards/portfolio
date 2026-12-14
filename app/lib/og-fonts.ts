import { readFileSync } from "node:fs";
import path from "node:path";

type OgFont = {
  name: string;
  data: Buffer;
  weight: 500 | 700;
  style: "normal";
};

let cachedFonts: OgFont[] | null = null;

/** Load and cache bundled WOFF fonts for crisp Satori/ImageResponse OG rendering. */
export function getOgFonts(): OgFont[] {
  if (cachedFonts) return cachedFonts;

  const fontsDir = path.join(process.cwd(), "node_modules", "@fontsource");

  cachedFonts = [
    {
      name: "Newsreader",
      data: readFileSync(
        path.join(fontsDir, "newsreader", "files", "newsreader-latin-700-normal.woff")
      ),
      weight: 700,
      style: "normal",
    },
    {
      name: "Geist",
      data: readFileSync(
        path.join(fontsDir, "geist", "files", "geist-latin-500-normal.woff")
      ),
      weight: 500,
      style: "normal",
    },
    {
      name: "Geist",
      data: readFileSync(
        path.join(fontsDir, "geist", "files", "geist-latin-700-normal.woff")
      ),
      weight: 700,
      style: "normal",
    },
  ];

  return cachedFonts;
}
