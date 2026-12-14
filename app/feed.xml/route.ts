import { getAllPosts } from "../lib/writing";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export async function GET() {
  const posts = getAllPosts();
  const lastBuildDate =
    posts.length > 0 ? new Date(posts[0].updatedAt).toUTCString() : new Date().toUTCString();

  const itemsXml = posts
    .map((post) => {
      const link = `https://ryanjrichards.io/writing/${post.slug}`;
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${escapeXml(new Date(post.publishedAt).toUTCString())}</pubDate>`,
        `      <description>${escapeXml(post.description)}</description>`,
        ...post.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`),
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const rss = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    "    <title>Ryan J. Richards — Writing &amp; Field Notes</title>",
    "    <link>https://ryanjrichards.io/writing</link>",
    "    <description>Essays and field notes on enterprise code intelligence, Model Context Protocol (MCP), Fortune 1000 technical discovery, and production web engineering.</description>",
    "    <language>en-us</language>",
    `    <lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>`,
    '    <atom:link href="https://ryanjrichards.io/feed.xml" rel="self" type="application/rss+xml" />',
    itemsXml,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
