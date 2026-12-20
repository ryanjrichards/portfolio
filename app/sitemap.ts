import type { MetadataRoute } from "next";
import pageDates from "./lib/page-dates.json";
import { getAllPosts } from "./lib/writing";

/**
 * lastModified must stay accurate, since search engines ignore lastmod values that turn out to
 * be unreliable. Articles and the writing index use their own dates; every other route uses the
 * day its content last changed in git, from page-dates.json (`npm run dates`, checked by the
 * unit tests).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  const articleEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `https://ryanjrichards.io/writing/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const latestArticleUpdate = posts
    .map((post) => post.updatedAt)
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime())[0];

  return [
    {
      url: "https://ryanjrichards.io",
      lastModified: pageDates["/"],
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://ryanjrichards.io/resume",
      lastModified: pageDates["/resume"],
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://ryanjrichards.io/use-cases",
      lastModified: pageDates["/use-cases"],
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://ryanjrichards.io/certifications",
      lastModified: pageDates["/certifications"],
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://ryanjrichards.io/about",
      lastModified: pageDates["/about"],
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: "https://ryanjrichards.io/contact",
      lastModified: pageDates["/contact"],
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: "https://ryanjrichards.io/architecture",
      lastModified: pageDates["/architecture"],
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://ryanjrichards.io/writing",
      ...(latestArticleUpdate ? { lastModified: latestArticleUpdate } : {}),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...articleEntries,
    {
      url: "https://ryanjrichards.io/mcp-evaluation-checklist",
      lastModified: pageDates["/mcp-evaluation-checklist"],
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://ryanjrichards.io/privacy",
      lastModified: pageDates["/privacy"],
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
