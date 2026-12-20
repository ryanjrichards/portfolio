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
export const PIN_RADIUS = 6;
/** Gap between a pin's edge and its label. */
const LABEL_GAP = 5;

/** Where a pin's city label goes, from the side chosen in interests.ts. */
function labelFor(x, y, side = "right") {
  const d = PIN_RADIUS + LABEL_GAP;
  switch (side) {
    case "left":
      return { lx: fmt(x - d), ly: fmt(y), anchor: "end" };
    case "above":
      return { lx: fmt(x), ly: fmt(y - d - 6), anchor: "middle" };
    case "below":
      return { lx: fmt(x), ly: fmt(y + d + 6), anchor: "middle" };
    default:
      return { lx: fmt(x + d), ly: fmt(y), anchor: "start" };
  }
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
    // Each pin sits on the place itself, with its city name beside it. A planned move carries
    // movingIn, which tells PlacesMap to draw an open pin.
    pins: places.map((p) => {
      const [x, y] = projection([p.lon, p.lat]);
      return {
        movingIn: p.movingIn,
        city: p.city,
        region: p.region,
        name: p.mapName ?? p.city,
        x: fmt(x),
        y: fmt(y),
        ...labelFor(x, y, p.labelSide),
      };
    }),
    // State and country names, placed by hand (lon/lat) clear of the pins. Singapore has no
    // country label: its city label already names it.
    labels: (typeof labels === "function" ? labels(projection) : labels).map(
      ({ text, lon, lat, anchor = "middle", size, dx = 0, dy = 0 }) => {
        const [x, y] = projection([lon, lat]);
        return { text, x: fmt(x + dx), y: fmt(y + dy), anchor, ...(size ? { size } : {}) };
      }
    ),
  };
}

/** Two-letter codes for the states the eastern US map can show. */
const POSTAL = {
  Alabama: "AL", Connecticut: "CT", Florida: "FL", Georgia: "GA", Illinois: "IL", Indiana: "IN",
  Kentucky: "KY", Maryland: "MD", Massachusetts: "MA", Michigan: "MI", "New Hampshire": "NH",
  "New Jersey": "NJ", "New York": "NY", "North Carolina": "NC", Ohio: "OH", Pennsylvania: "PA",
  "South Carolina": "SC", Tennessee: "TN", Vermont: "VT", Virginia: "VA", "West Virginia": "WV",
};
/**
 * Where a code would sit on a pin or city label, it is moved (lon/lat, or a nudge in viewBox units).
 * Delaware, Rhode Island and DC are too small to label clearly, and are left out.
 */
const STATE_LABEL_PLACEMENT = {
  MI: { lon: -84.7, lat: 43.6 },
  FL: { lon: -82.2, lat: 29.0 },
  NJ: { lon: -72.6, lat: 38.45 },
  MD: { dx: -18, dy: 8 },
  PA: { dy: 6 },
};

function stateLabels(projection) {
  const path = geoPath(projection);
  return feature(states, states.objects.states)
    .features.filter((f) => POSTAL[f.properties.name])
    .map((f) => {
      const text = POSTAL[f.properties.name];
      const placement = STATE_LABEL_PLACEMENT[text] ?? {};
      const [lon, lat] = placement.lon !== undefined ? [placement.lon, placement.lat] : projection.invert(path.centroid(f));
      return { text, lon, lat, size: 13, dx: placement.dx, dy: placement.dy };
    })
    .filter(({ lon, lat }) => {
      const [x, y] = projection([lon, lat]);
      return x > 12 && x < WIDTH - 12 && y > 12 && y < HEIGHT - 12;
    });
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
    // Every state on the map by its two-letter code.
    labels: stateLabels,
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
