import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";

const ogHash = createHash("sha256")
  .update(readFileSync(path.join(process.cwd(), "app", "opengraph-image.tsx")))
  .update(readFileSync(path.join(process.cwd(), "public", "profile.jpg")))
  .digest("hex")
  .slice(0, 12);

/** Content-hashed URL for the root executive OG card so social caches bust automatically on edits. */
export const DEFAULT_OG_IMAGE_URL = `/opengraph-image?v=${ogHash}`;
