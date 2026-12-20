// Pre-renders the two regional maps on /about into app/lib/map-data.json, so the page ships plain
// SVG paths: no map library or tile server at runtime. Run with `npm run maps` after changing
// the places in app/lib/interests.ts.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { geoAlbers, geoMercator, geoPath } from "d3-geo";
import { feature, mesh } from "topojson-client";
import { placeGroups } from "../app/lib/interests.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const readJson = (path) => JSON.parse(readFileSync(`${root}/node_modules/${path}`, "utf8"));

const world = readJson("world-atlas/countries-50m.json");
const states = readJson("us-atlas/states-10m.json");

const WIDTH = 480;
const HEIGHT = 420;
/** Points closer than this (in viewBox units) to the last kept point are dropped. */
const MIN_STEP = 2;
/** Rings smaller than this (square viewBox units) are dropped. Singapore is about 20. */
const MIN_AREA = 6;

const fmt = (n) => Math.round(n * 10) / 10;

/** Pin radius in viewBox units; PlacesMap.tsx draws pins this size. */
export const PIN_RADIUS = 15;
/** Pins closer than this are pushed apart, with a leader line back to the true location. */
const MIN_PIN_GAP = PIN_RADIUS * 2 + 10;

/** Moves pins apart (in place) until no two are closer than MIN_PIN_GAP. */
function spreadPins(pins) {
  for (let pass = 0; pass < 20; pass++) {
    let moved = false;
    for (let i = 0; i < pins.length; i++) {
      for (let j = i + 1; j < pins.length; j++) {
        const a = pins[i];
        const b = pins[j];
        const dx = b.px - a.px;
        const dy = b.py - a.py;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist >= MIN_PIN_GAP) continue;
        const push = (MIN_PIN_GAP - dist) / 2 + 0.5;
        a.px -= (dx / dist) * push;
        a.py -= (dy / dist) * push;
        b.px += (dx / dist) * push;
        b.py += (dy / dist) * push;
        moved = true;
      }
    }
    if (!moved) break;
  }
  return pins.map((p) => ({ ...p, px: fmt(p.px), py: fmt(p.py) }));
}

/**
 * A geoPath context that writes compact SVG path data: near-duplicate points and specks too
 * small to see are dropped, and coordinates keep one decimal.
 */
function compactPath(projection, object) {
  const out = [];
  let ring = [];
  const flush = (closed) => {
    if (ring.length > 1) {
      let area = 0;
      for (let i = 0; i < ring.length; i++) {
        const [x1, y1] = ring[i];
        const [x2, y2] = ring[(i + 1) % ring.length];
        area += x1 * y2 - x2 * y1;
      }
      // Open lines (borders) are kept whatever their area.
      if (!closed || Math.abs(area / 2) >= MIN_AREA) {
        const [first, ...rest] = ring;
        out.push(
          `M${fmt(first[0])} ${fmt(first[1])}` +
            rest.map(([x, y]) => ` ${fmt(x)} ${fmt(y)}`).join("") +
            (closed ? "Z" : "")
        );
      }
    }
    ring = [];
  };
  const context = {
    moveTo(x, y) {
      flush(false);
      ring = [[x, y]];
    },
    lineTo(x, y) {
      const last = ring[ring.length - 1];
      if (Math.hypot(x - last[0], y - last[1]) >= MIN_STEP) ring.push([x, y]);
    },
    closePath() {
      flush(true);
    },
    arc() {},
  };
  geoPath(projection, context)(object);
  flush(false);
  return out.join("").replace(/ -/g, "-");
}

/** A rectangle of lon/lat corners for fitExtent. */
const bounds = ([west, south], [east, north]) => ({
  type: "MultiPoint",
  coordinates: [
    [west, south],
    [east, south],
    [west, north],
    [east, north],
  ],
});

function buildMap({ id, title, projection, frame, places, layers, labels }) {
  projection.fitExtent(
    [
      [24, 24],
      [WIDTH - 24, HEIGHT - 24],
    ],
    frame
  );
  projection.clipExtent([
    [-2, -2],
    [WIDTH + 2, HEIGHT + 2],
  ]);
  return {
    id,
    title,
    viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
    layers: Object.fromEntries(
      Object.entries(layers).map(([name, object]) => [name, compactPath(projection, object)])
    ),
    // x/y is the place itself; px/py is where its numbered pin is drawn.
    pins: spreadPins(
      places.map((p) => {
        const [x, y] = projection([p.lon, p.lat]);
        // A planned move has no number; movingIn tells PlacesMap to draw it as an open pin.
        return { n: p.n, movingIn: p.movingIn, city: p.city, region: p.region, x: fmt(x), y: fmt(y), px: x, py: y };
      })
    ),
    // State and country names, placed by hand (lon/lat) clear of the pins.
    labels: labels.map(({ text, lon, lat, anchor = "middle" }) => {
      const [x, y] = projection([lon, lat]);
      return { text, x: fmt(x), y: fmt(y), anchor };
    }),
  };
}

const countries = feature(world, world.objects.countries);
const notUs = {
  type: "FeatureCollection",
  features: countries.features.filter((f) => f.properties.name !== "United States of America"),
};

const us = placeGroups.find((g) => g.label === "United States").places;
const europe = placeGroups.find((g) => g.label === "Europe").places;
const asia = placeGroups.find((g) => g.label === "Asia").places;

const maps = [
  buildMap({
    id: "us",
    title: "Eastern United States",
    projection: geoAlbers().parallels([29.5, 45.5]).rotate([80, 0]),
    frame: bounds([-86, 29], [-72.5, 43.5]),
    places: us,
    labels: [
      { text: "Michigan", lon: -84.7, lat: 43.7 },
      { text: "Ohio", lon: -82.7, lat: 40.2 },
      { text: "Pennsylvania", lon: -76.7, lat: 41.75 },
      { text: "New Jersey", lon: -74.3, lat: 39.2, anchor: "start" },
      { text: "Florida", lon: -82.4, lat: 29.4 },
    ],
    layers: {
      // Canada and other neighbours, drawn faintly behind the US.
      land: notUs,
      nation: feature(states, states.objects.nation),
      borders: mesh(states, states.objects.states, (a, b) => a !== b),
    },
  }),
  buildMap({
    id: "europe",
    title: "United Kingdom",
    projection: geoMercator(),
    frame: bounds([-10.5, 49.6], [2.2, 58.8]),
    places: europe,
    labels: [
      { text: "United Kingdom", lon: -2.3, lat: 54.4 },
      { text: "Ireland", lon: -8.1, lat: 53.1 },
      { text: "France", lon: 1.4, lat: 49.85, anchor: "end" },
    ],
    layers: {
      land: countries,
      borders: mesh(world, world.objects.countries, (a, b) => a !== b),
    },
  }),
  buildMap({
    id: "asia",
    title: "Southeast & East Asia",
    projection: geoMercator(),
    frame: bounds([97, -2], [127, 34]),
    places: asia,
    labels: [
      { text: "China", lon: 112.5, lat: 29.5 },
      { text: "Malaysia", lon: 101.3, lat: 6.4 },
      { text: "Singapore", lon: 106.4, lat: 1.1, anchor: "start" },
    ],
    layers: {
      land: countries,
      borders: mesh(world, world.objects.countries, (a, b) => a !== b),
    },
  }),
];

const out = `${root}/app/lib/map-data.json`;
writeFileSync(out, `${JSON.stringify({ maps }, null, 0)}\n`);
console.log(`Wrote ${out} (${(readFileSync(out).length / 1024).toFixed(1)} KB)`);
for (const map of maps) {
  for (const [name, d] of Object.entries(map.layers)) console.log(`  ${map.id}.${name}: ${(d.length / 1024).toFixed(1)} KB`);
}
