import type { MetadataRoute } from "next";
import { getAllPosts } from "./lib/writing";

/**
 * lastModified is only set where the date is known to be accurate (articles and the writing
 * index), since search engines ignore lastmod values that turn out to be unreliable.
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
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://ryanjrichards.io/resume",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://ryanjrichards.io/use-cases",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://ryanjrichards.io/certifications",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://ryanjrichards.io/about",
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: "https://ryanjrichards.io/contact",
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: "https://ryanjrichards.io/architecture",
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
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://ryanjrichards.io/privacy",
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
