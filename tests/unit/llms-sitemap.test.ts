import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import sitemap from "../../app/sitemap";
import { faqs } from "../../app/components/Faq";
import { PRESS_BIO } from "../../app/lib/press";

const read = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");

describe("llms-full.txt", () => {
  const full = read("public/llms-full.txt");

  it("links every site page that llms.txt links", () => {
    const pages = new Set(read("public/llms.txt").match(/\(https:\/\/ryanjrichards\.io\/[a-z-]+\)/g));
    for (const page of pages) expect(full).toContain(page);
  });

  it("carries the press bio word for word", () => {
    expect(full).toContain(PRESS_BIO);
    expect(full).toContain("https://ryanjrichards.io/contact#press-kit");
  });

  it.each(faqs)("answers “$question” as the homepage FAQ does", (item) => {
    expect(full).toContain(`### ${item.question}`);
    expect(full).toContain(item.answerText);
  });
});

describe("sitemap lastmod", () => {
  it("gives every URL a lastmod", () => {
    for (const entry of sitemap()) expect(entry.lastModified, entry.url).toBeTruthy();
  });

  it("keeps page-dates.json in step with git (`npm run dates`)", () => {
    expect(() => execFileSync("node", ["scripts/page-dates.mjs", "--check"], { stdio: "pipe" })).not.toThrow();
  });
});
