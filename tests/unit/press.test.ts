import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BASE_LOCATION } from "../../app/lib/location";
import { HEADSHOT, PRESS_BIO } from "../../app/lib/press";

const read = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");

describe("press kit", () => {
  it("keeps the bio to two sentences", () => {
    // Sentence ends follow a lowercase word, so the initial in "Ryan J. Richards" does not count.
    expect(PRESS_BIO.match(/[a-z]{2}[.!?](\s|$)/g)).toHaveLength(2);
  });

  it("states the current role, base and previous role", () => {
    expect(PRESS_BIO).toContain("Enterprise Account Executive at CoreStory");
    expect(PRESS_BIO).toContain(`based in ${BASE_LOCATION.label}`);
    expect(PRESS_BIO).toContain("Senior Enterprise Sales Engineer at Datadog");
  });

  it("offers a headshot that exists, at the size it states", () => {
    const path = `public${HEADSHOT.src}`;
    expect(existsSync(new URL(`../../${path}`, import.meta.url))).toBe(true);
    // A baseline JPEG's SOF0 marker holds height then width.
    const jpg = readFileSync(new URL(`../../${path}`, import.meta.url));
    const sof = jpg.indexOf(Buffer.from([0xff, 0xc0]));
    expect(sof).toBeGreaterThan(0);
    expect([jpg.readUInt16BE(sof + 7), jpg.readUInt16BE(sof + 5)]).toEqual([HEADSHOT.width, HEADSHOT.height]);
  });

  it("gives llms.txt the same bio, word for word", () => {
    expect(read("public/llms.txt")).toContain(PRESS_BIO);
  });
});
