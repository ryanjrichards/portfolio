import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { checklistSections } from "../../app/lib/checklist";
import { experience } from "../../app/lib/resume";
import { resumeHighlights } from "../../app/lib/resume-highlights";
import { engagementScenarios } from "../../app/lib/use-cases";
import { getAllPosts } from "../../app/lib/writing";

const read = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");
const postSlugs = new Set(getAllPosts().map((post) => post.slug));

describe("use case snapshots", () => {
  it.each(engagementScenarios)("$context reads Problem → Approach → Outcome", (scenario) => {
    expect(scenario.problem).toMatch(/\.$/);
    expect(scenario.approach).toMatch(/\.$/);
    expect(scenario.outcome.headline).not.toBe("");
    expect(scenario.outcome.detail).not.toBe("");
  });

  it.each(engagementScenarios)("$context links a post on this site with a descriptive phrase", (scenario) => {
    expect(postSlugs).toContain(scenario.relatedPost.slug);
    expect(scenario.relatedPost.anchor.split(" ").length).toBeGreaterThanOrEqual(4);
  });

  it.each(engagementScenarios)("$context backs its outcome with a labeled, checkable source", (scenario) => {
    expect(scenario.outcome.evidence.length).toBeGreaterThan(0);
    for (const item of scenario.outcome.evidence) {
      if (item.kind === "Measured on this site") {
        // Figures from this site's own run point at the public tests that produced them.
        const path = item.sourceUrl.replace("https://github.com/ryanjrichards/portfolio/blob/main/", "");
        expect(path).not.toBe(item.sourceUrl);
        expect(existsSync(new URL(`../../${path}`, import.meta.url))).toBe(true);
      } else {
        expect(["Customer-reported", "CoreStory benchmark"]).toContain(item.kind);
        expect(item.sourceUrl).toMatch(/^https:\/\/corestory\.ai\/post\//);
      }
    }
  });

  it("names no customer", () => {
    // Anonymized by design; the snapshots describe situations, not accounts.
    const text = JSON.stringify(engagementScenarios);
    expect(text).not.toMatch(/\b(Inc|LLC|Corp|Bank|Insurance Co)\b/);
  });
});

describe("MCP evaluation checklist", () => {
  it("has three sections, each sourced from a post on this site", () => {
    expect(checklistSections).toHaveLength(3);
    for (const section of checklistSections) {
      expect(postSlugs).toContain(section.source.slug);
      expect(section.items.length).toBeGreaterThanOrEqual(4);
    }
  });

  it("is in the sitemap and llms.txt", () => {
    expect(read("app/sitemap.ts")).toContain("https://ryanjrichards.io/mcp-evaluation-checklist");
    expect(read("public/llms.txt")).toContain("https://ryanjrichards.io/mcp-evaluation-checklist");
  });
});

describe("resume highlights", () => {
  const bullets = experience.flatMap((employer) => employer.roles.flatMap((role) => role.bullets)).join("\n");

  it.each(resumeHighlights)("$value $label is backed by a role on the page", (item) => {
    const backing: Record<string, RegExp[]> = {
      "2025": [/2025 SE Overachiever of the Year/],
      Led: [/led the Solutions Architect team in closed-won revenue/i],
      "426%": [/426% quota attainment/],
      "$2M+": [/\$2M\+ book of business across 20 enterprise accounts/, /95%/],
    };
    for (const pattern of backing[item.value]) expect(bullets).toMatch(pattern);
  });
});

describe("Person schema", () => {
  const layout = read("app/layout.tsx");

  it("declares alumniOf, worksFor and knowsAbout", () => {
    expect(layout).toMatch(/alumniOf: \{\s*"@type": "CollegeOrUniversity",\s*name: "University of Pittsburgh"/);
    expect(layout).toMatch(/worksFor: \{\s*"@type": "Organization",\s*name: "CoreStory"/);
    for (const topic of ["Model Context Protocol (MCP)", "Code Intelligence", "Observability", "Enterprise Software Sales"]) {
      expect(layout).toContain(`"${topic}"`);
    }
  });
});
