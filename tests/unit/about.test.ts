import { describe, expect, it } from "vitest";
import mapData from "../../app/lib/map-data.json";
import { countryCount, placeCount, placeGroups } from "../../app/lib/interests";

const places = placeGroups.flatMap((group) => group.places);
const lived = places.filter((place) => place.movingIn === undefined);
const upcoming = places.filter((place) => place.movingIn !== undefined);

describe("places", () => {
  it("lists Jacksonville as the move planned for 2027, not a place lived", () => {
    expect(upcoming).toEqual([expect.objectContaining({ city: "Jacksonville", region: "Florida", movingIn: 2027 })]);
    expect(upcoming[0].n).toBeUndefined();
  });

  it("numbers only the places lived, 1 to N in page order", () => {
    expect(lived.map((place) => place.n)).toEqual(lived.map((_, i) => i + 1));
  });

  it("counts only the places lived and their countries", () => {
    expect(placeCount).toBe(lived.length);
    expect(placeCount).toBe(8);
    expect(countryCount).toBe(4);
  });

  it("has map pins that match the places (run `npm run maps` after changing them)", () => {
    const pins = mapData.maps.flatMap((map) => map.pins);
    expect(pins.map((pin) => ({ city: pin.city, n: pin.n, movingIn: pin.movingIn }))).toEqual(
      places.map((place) => ({ city: place.city, n: place.n, movingIn: place.movingIn }))
    );
  });
});
