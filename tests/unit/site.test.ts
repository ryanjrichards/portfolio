import { readdirSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getBookingUrl } from "../../app/lib/booking";
import { cspReportEndpoint, DD_CLIENT_TOKEN } from "../../app/lib/datadog";
import { getAllPosts, getPostBySlug, postToMarkdown } from "../../app/lib/writing";
import sitemap from "../../app/sitemap";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("getBookingUrl", () => {
  it("uses the default HTTPS calendar link when nothing is configured", () => {
    vi.stubEnv("NEXT_PUBLIC_BOOKING_URL", "");
    expect(getBookingUrl()).toMatch(/^https:\/\//);
  });

  it("uses a configured HTTPS link", () => {
    vi.stubEnv("NEXT_PUBLIC_BOOKING_URL", "https://cal.example.com/ryan");
    expect(getBookingUrl()).toBe("https://cal.example.com/ryan");
  });

  it("rejects links that are not HTTPS", () => {
    vi.stubEnv("NEXT_PUBLIC_BOOKING_URL", "http://cal.example.com/ryan");
    expect(getBookingUrl()).toBeNull();
    vi.stubEnv("NEXT_PUBLIC_BOOKING_URL", "javascript:alert(1)");
    expect(getBookingUrl()).toBeNull();
  });
});

describe("cspReportEndpoint", () => {
  const url = new URL(cspReportEndpoint("production", "abc123"));

  it("targets Datadog's browser log intake", () => {
    expect(url.origin).toBe("https://browser-intake-datadoghq.com");
    expect(url.pathname).toBe("/api/v2/logs");
  });

  it("authenticates with the public client token, never an API key", () => {
    expect(url.searchParams.get("dd-api-key")).toBe(DD_CLIENT_TOKEN);
    expect(DD_CLIENT_TOKEN).toMatch(/^pub/);
  });

  it("marks reports as CSP reports with unified service tags", () => {
    expect(url.searchParams.get("dd-evp-origin")).toBe("content-security-policy");
    expect(url.searchParams.get("ddsource")).toBe("csp-report");
    expect(url.searchParams.get("ddtags")).toBe("service:portfolio,env:production,version:abc123");
  });
});

describe("writing", () => {
  const posts = getAllPosts();

  it("lists posts newest first with unique slugs", () => {
    const times = posts.map((post) => new Date(post.publishedAt).getTime());
    expect(times).toEqual([...times].sort((a, b) => b - a));
    expect(new Set(posts.map((post) => post.slug)).size).toBe(posts.length);
  });

  it("never dates an update before publication", () => {
    for (const post of posts) {
      expect(new Date(post.updatedAt).getTime()).toBeGreaterThanOrEqual(
        new Date(post.publishedAt).getTime()
      );
    }
  });

  it("finds posts by slug and renders them as Markdown", () => {
    const [first] = posts;
    expect(getPostBySlug(first.slug)).toBe(first);
    expect(getPostBySlug("no-such-post")).toBeUndefined();
    expect(postToMarkdown(first)).toContain(first.title);
  });
});

describe("sitemap", () => {
  const entries = sitemap();
  const urls = entries.map((entry) => entry.url);

  it("lists unique absolute HTTPS URLs on the canonical host", () => {
    expect(new Set(urls).size).toBe(urls.length);
    for (const url of urls) {
      expect(url.startsWith("https://ryanjrichards.io")).toBe(true);
    }
  });

  it("includes every article and the privacy notice", () => {
    for (const post of getAllPosts()) {
      expect(urls).toContain(`https://ryanjrichards.io/writing/${post.slug}`);
    }
    expect(urls).toContain("https://ryanjrichards.io/privacy");
  });

  it("lists every static page in the app directory", () => {
    const pages = readdirSync("app", { recursive: true, encoding: "utf8" })
      .filter((file) => /(^|\/)page\.tsx$/.test(file) && !file.includes("["))
      .map((file) => file.replace(/(^|\/)page\.tsx$/, ""));
    expect(pages.length).toBeGreaterThan(5);
    for (const route of pages) {
      expect(urls).toContain(`https://ryanjrichards.io${route ? `/${route}` : ""}`);
    }
  });

  it("dates only the entries whose date is known", () => {
    const dated = entries.filter((entry) => entry.lastModified).map((entry) => entry.url);
    expect(dated).toContain("https://ryanjrichards.io/writing");
    expect(dated).not.toContain("https://ryanjrichards.io");
    expect(dated).not.toContain("https://ryanjrichards.io/privacy");
  });
});
