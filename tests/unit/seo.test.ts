import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { certifications } from "../../app/lib/certifications";
import { BASE_LOCATION, NEXT_LOCATION } from "../../app/lib/location";
import { externalWriting } from "../../app/lib/writing";

const read = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");

// Every place outside certifications.ts that repeats a credential link or the profile location.
const PUBLIC_FILES = [
  "app/layout.tsx",
  "app/resume/page.tsx",
  "app/components/Faq.tsx",
  "public/llms.txt",
  "public/llms-full.txt",
];

// Pages that say where Ryan is based or worked, besides PUBLIC_FILES.
const LOCATION_FILES = [
  "app/manifest.ts",
  "app/resume/layout.tsx",
  "app/components/Hero.tsx",
  "app/components/About.tsx",
  "app/components/Contact.tsx",
  "app/components/Experience.tsx",
  "app/components/WebMcpTools.tsx",
];

describe("credential links", () => {
  const credentialUrls = certifications.flatMap((cert) => (cert.credentialUrl ? [cert.credentialUrl] : []));

  // Credly moved these badges; the old URLs answer with a 302 to the ones in certifications.ts.
  const RETIRED_BADGE_URLS = [
    "https://www.credly.com/badges/3df94913-02f6-4bd3-ad07-dea8c630c6b1",
    "https://www.credly.com/badges/c8dd84d7-dd02-429a-a98d-0e1f1ccabb03",
    "https://www.credly.com/badges/b9e7ea8c-3c0c-48e2-a716-24345336b98a",
  ];

  it.each(["app/lib/certifications.ts", ...PUBLIC_FILES])("%s links no retired Credly badge", (path) => {
    const text = read(path);
    for (const url of RETIRED_BADGE_URLS) expect(text).not.toContain(url);
  });

  it.each(["app/layout.tsx", "app/resume/page.tsx", "public/llms.txt", "public/llms-full.txt"])(
    "%s links exactly the credentials in certifications.ts",
    (path) => {
      const linked = read(path).match(
        /https:\/\/(?:www\.credly\.com\/badges|huggingface\.co\/datasets\/mcp-course)\/[^\s)"'`]+/g
      );
      expect(new Set(linked)).toEqual(new Set(credentialUrls));
    }
  );
});

describe("location", () => {
  it("is Greater Cleveland, Ohio until the move to Metro Jacksonville, Florida", () => {
    expect(BASE_LOCATION.label).toBe("Greater Cleveland, Ohio");
    expect(NEXT_LOCATION.label).toBe("Metro Jacksonville, Florida");
  });

  it("gives the base location as the Person's address", () => {
    const layout = read("app/layout.tsx");
    expect(layout).toContain("addressLocality: BASE_LOCATION.locality");
    expect(layout).toContain("addressRegion: BASE_LOCATION.region");
  });

  it.each(["public/llms.txt", "public/llms-full.txt"])("%s gives the base location", (path) => {
    expect(read(path)).toContain(`**Location:** ${BASE_LOCATION.label}, United States`);
  });

  // Search snippets quoted /resume's "Cleveland, Ohio" while / said "Greater Cleveland, Ohio".
  it.each([...PUBLIC_FILES, ...LOCATION_FILES])("%s never shortens the region to Cleveland, Ohio", (path) => {
    expect(read(path)).not.toMatch(/(?<!Greater )Cleveland, (Ohio|OH)\b/);
  });
});

describe("externalWriting", () => {
  it("lists bylined articles on other sites, newest first", () => {
    expect(externalWriting.length).toBeGreaterThan(0);
    const times = externalWriting.map((item) => new Date(item.publishedAt).getTime());
    expect(times.every(Number.isFinite)).toBe(true);
    expect(times).toEqual([...times].sort((a, b) => b - a));
    for (const item of externalWriting) {
      expect(new URL(item.url).protocol).toBe("https:");
      expect(new URL(item.url).hostname).not.toBe("ryanjrichards.io");
    }
  });

  it("includes the three 2024 Appen articles", () => {
    expect(externalWriting.map((item) => item.url)).toEqual(
      expect.arrayContaining([
        "https://www.appen.com/blog/appen-advantage-in-rag-optimization",
        "https://www.appen.com/blog/understanding-large-language-models-context-windows",
        "https://www.appen.com/blog/nvidia-gtc-event-recap",
      ])
    );
  });

  it("is listed for agents in llms.txt", () => {
    const llms = read("public/llms.txt");
    for (const item of externalWriting) expect(llms).toContain(item.url);
  });

  it("records the arXiv paper that cites the context-windows article", () => {
    const article = externalWriting.find((item) => item.url.endsWith("/understanding-large-language-models-context-windows"));
    expect(article?.citedBy).toEqual([
      expect.objectContaining({ url: "https://arxiv.org/abs/2411.18143" }),
    ]);
    for (const path of ["public/llms.txt", "public/llms-full.txt"]) {
      expect(read(path)).toContain("https://arxiv.org/abs/2411.18143");
    }
  });

  it("only cites over HTTPS, with a title, authors and a valid date", () => {
    for (const citation of externalWriting.flatMap((item) => item.citedBy ?? [])) {
      expect(new URL(citation.url).protocol).toBe("https:");
      expect(citation.title).not.toBe("");
      expect(citation.authors.length).toBeGreaterThan(0);
      expect(Number.isFinite(new Date(citation.publishedAt).getTime())).toBe(true);
    }
  });
});

describe("co-authors", () => {
  it("links each credited co-author to a LinkedIn profile, also in llms-full.txt", () => {
    const full = read("public/llms-full.txt");
    for (const coAuthor of externalWriting.flatMap((item) => item.coAuthors)) {
      expect(coAuthor.url).toMatch(/^https:\/\/www\.linkedin\.com\/in\/[a-z0-9-]+\/$/);
      expect(full).toContain(`[${coAuthor.name}](${coAuthor.url})`);
    }
  });
});
