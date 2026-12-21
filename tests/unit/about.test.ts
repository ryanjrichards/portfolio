import { NEXT_LOCATION } from "../../app/lib/location";
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import mapData from "../../app/lib/map-data.json";
import { countryCount, placeCount, placeGroups, vehicles } from "../../app/lib/interests";
import { ABOUT_ARC, ABOUT_INTRO, ABOUT_PRINCIPLES } from "../../app/lib/about";

const places = placeGroups.flatMap((group) => group.places);
const lived = places.filter((place) => place.movingIn === undefined);
const upcoming = places.filter((place) => place.movingIn !== undefined);
const read = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");

describe("places", () => {
  it("lists Metro Jacksonville as the move planned for 2027, not a place lived", () => {
    expect(upcoming).toEqual([
      expect.objectContaining({ city: NEXT_LOCATION.locality, region: NEXT_LOCATION.region, movingIn: NEXT_LOCATION.year }),
    ]);
  });

  it("lists each place once, with no order implied", () => {
    expect(new Set(places.map((place) => place.city)).size).toBe(places.length);
    expect(places.some((place) => "n" in place)).toBe(false);
    expect(places.find((place) => place.city === "London")).toMatchObject({ region: "United Kingdom" });
  });

  it("counts only the places lived and their countries", () => {
    expect(placeCount).toBe(lived.length);
    expect(placeCount).toBe(9);
    expect(countryCount).toBe(5);
  });

  it("has map pins that match the places (run `npm run maps` after changing them)", () => {
    const pins = mapData.maps.flatMap((map) => map.pins) as Array<{ city: string; name: string; movingIn?: number }>;
    // Labelled by name, never numbered.
    expect(pins.every((pin) => !("n" in pin))).toBe(true);
    expect(pins.map((pin) => ({ city: pin.city, name: pin.name, movingIn: pin.movingIn }))).toEqual(
      places.map((place) => ({ city: place.city, name: place.mapName ?? place.city, movingIn: place.movingIn }))
    );
  });

  it("is described the same way in the page description and llms.txt", () => {
    expect(read("app/about/page.tsx")).toMatch(/the US, the UK, Malaysia, China and Singapore/);
    const llms = read("public/llms.txt");
    for (const place of lived) expect(llms).toContain(place.city);
    expect(llms).toContain("next: Metro Jacksonville FL (2027)");
  });
});

describe("about copy", () => {
  it("keeps the intro to two sentences and the arc under 90 words", () => {
    expect(ABOUT_INTRO).toHaveLength(2);
    expect(ABOUT_ARC.split(/\s+/).length).toBeLessThanOrEqual(90);
  });

  it("names the location only as Greater Cleveland, Ohio", () => {
    expect(ABOUT_INTRO.join(" ")).toContain("Greater Cleveland, Ohio");
  });

  it("backs each principle with a page on the site", () => {
    expect(ABOUT_PRINCIPLES).toHaveLength(3);
    for (const { link } of ABOUT_PRINCIPLES) expect(link.href).toMatch(/^\/(writing|use-cases)/);
  });

  it("gives every vehicle card a first line (year, or a note when the year is unknown)", () => {
    for (const vehicle of vehicles) expect(vehicle.year ?? vehicle.note).toBeTruthy();
  });

  it("backs every vehicle photo with an existing file under public/", () => {
    for (const vehicle of vehicles) {
      expect(vehicle.photos.length).toBeGreaterThanOrEqual(1);
      for (const photo of vehicle.photos) {
        expect(existsSync(new URL(`../../public${photo.src}`, import.meta.url)), photo.src).toBe(true);
      }
    }
  });

  it("includes the three BMW X5 photos (keeping the snow front photo first) and the 2006 BMW 325i under Previously", () => {
    const x5 = vehicles.find((v) => v.name === "BMW X5");
    expect(x5?.current).toBe(true);
    expect(x5?.photos).toHaveLength(3);
    expect(x5?.photos[0].src).toBe("/interests/bmw-x5.jpg");

    const e90 = vehicles.find((v) => v.name === "BMW 325i");
    expect(e90).toMatchObject({
      year: 2006,
      spec: "3.0L inline-6 · 215 hp",
      current: false,
      note: "Learned to drive in",
    });
    expect(e90?.photos).toHaveLength(2);
  });
});
