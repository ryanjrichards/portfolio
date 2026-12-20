import { NEXT_LOCATION } from "../../app/lib/location";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import mapData from "../../app/lib/map-data.json";
import { countryCount, placeCount, placeGroups } from "../../app/lib/interests";

const places = placeGroups.flatMap((group) => group.places);
const lived = places.filter((place) => place.movingIn === undefined);
const upcoming = places.filter((place) => place.movingIn !== undefined);
const read = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");
const numberOf = (city: string) => places.find((place) => place.city === city)?.n;

describe("places", () => {
  it("lists Metro Jacksonville as the move planned for 2027, not a place lived", () => {
    expect(upcoming).toEqual([
      expect.objectContaining({ city: NEXT_LOCATION.locality, region: NEXT_LOCATION.region, movingIn: NEXT_LOCATION.year }),
    ]);
    expect(upcoming[0].n).toBeUndefined();
  });

  it("numbers each place lived exactly once, 1 to N", () => {
    // Numbers follow the order Ryan lived in places; the cards are grouped by region instead.
    expect(lived.map((place) => place.n).sort((a, b) => a! - b!)).toEqual(lived.map((_, i) => i + 1));
  });

  it("puts London in the United Kingdom, between Pittsburgh and Ann Arbor", () => {
    expect(places.find((place) => place.city === "London")).toMatchObject({ region: "United Kingdom" });
    expect(numberOf("London")).toBe(numberOf("Pittsburgh")! + 1);
    expect(numberOf("Ann Arbor")).toBe(numberOf("London")! + 1);
  });

  it("counts only the places lived and their countries", () => {
    expect(placeCount).toBe(lived.length);
    expect(placeCount).toBe(9);
    expect(countryCount).toBe(5);
  });

  it("has map pins that match the places (run `npm run maps` after changing them)", () => {
    const pins = mapData.maps.flatMap((map) => map.pins);
    expect(pins.map((pin) => ({ city: pin.city, n: pin.n, movingIn: pin.movingIn }))).toEqual(
      places.map((place) => ({ city: place.city, n: place.n, movingIn: place.movingIn }))
    );
  });

  it("is described the same way in the page description and llms.txt", () => {
    expect(read("app/about/page.tsx")).toMatch(/the US, the UK, Malaysia, China and Singapore/);
    const llms = read("public/llms.txt");
    for (const place of lived) expect(llms).toContain(place.city);
    expect(llms).toContain("next: Metro Jacksonville FL (2027)");
  });
});
