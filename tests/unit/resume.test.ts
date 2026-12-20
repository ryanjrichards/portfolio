import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { experience, RESUME_SUMMARY } from "../../app/lib/resume";

const llmsFull = readFileSync(new URL("../../public/llms-full.txt", import.meta.url), "utf8");
const roles = experience.flatMap((employer) => employer.roles.map((role) => ({ ...role, company: employer.company })));

describe("resume", () => {
  it("keeps the summary to three sentences", () => {
    expect(RESUME_SUMMARY.match(/[a-z)][.!?](\s|$)/g)).toHaveLength(3);
  });

  // Recruiter guidance: 3–5 bullets for recent roles, no more than 3 before that. A role started
  // in the last few months has little to show yet, so 2 is enough there.
  it.each(roles.filter((role) => role.bullets.length > 0).map((role, i) => ({ ...role, i })))(
    "$company · $title has a fitting number of bullets",
    (role) => {
      const [min, max] = role.i === 0 ? [2, 3] : role.i < 3 ? [3, 5] : [1, 3];
      expect(role.bullets.length).toBeGreaterThanOrEqual(min);
      expect(role.bullets.length).toBeLessThanOrEqual(max);
    }
  );

  it("keeps bullets to about two printed lines", () => {
    for (const role of roles) for (const bullet of role.bullets) expect(bullet.length, bullet).toBeLessThanOrEqual(200);
  });

  it("lists one header per company, promotions under it", () => {
    const companies = experience.map((employer) => employer.company);
    expect(new Set(companies).size).toBe(companies.length);
  });

  it("matches llms-full.txt, bullet for bullet", () => {
    for (const role of roles) {
      expect(llmsFull).toContain(`**${role.title}** · ${role.dates} · ${role.location}`);
      for (const bullet of role.bullets) expect(llmsFull).toContain(`- ${bullet}.`);
    }
  });
});
