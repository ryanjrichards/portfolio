import type { MetadataRoute } from "next";

const LAST_MODIFIED = "2026-12-14";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://ryanjrichards.io",
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://ryanjrichards.io/resume",
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
