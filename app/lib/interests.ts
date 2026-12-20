export type Place = {
  /** Number shown on the place card and its map pin. Only places lived are numbered. */
  n?: number;
  /** Year of a planned move. Set only for a place Ryan has not lived in yet. */
  movingIn?: number;
  city: string;
  region: string;
  lat: number;
  lon: number;
};

export type PlaceGroup = { label: string; places: Place[] };

/**
 * Places Ryan has lived, and the next one, grouped by part of the world. Numbers follow the order
 * he lived in them, so they jump between groups (London came between Pittsburgh and Ann Arbor).
 */
export const placeGroups: PlaceGroup[] = [
  {
    label: "United States",
    places: [
      { n: 1, city: "Greater Philadelphia", region: "Pennsylvania", lat: 39.95, lon: -75.17 },
      { n: 2, city: "Ocean Beach", region: "New Jersey", lat: 39.97, lon: -74.07 },
      { n: 3, city: "Pittsburgh", region: "Pennsylvania", lat: 40.44, lon: -79.99 },
      { n: 5, city: "Ann Arbor", region: "Michigan", lat: 42.28, lon: -83.74 },
      { n: 6, city: "Greater Cleveland", region: "Ohio", lat: 41.5, lon: -81.69 },
      { movingIn: 2027, city: "Metro Jacksonville", region: "Florida", lat: 30.33, lon: -81.66 },
    ],
  },
  {
    label: "Europe",
    places: [{ n: 4, city: "London", region: "United Kingdom", lat: 51.51, lon: -0.13 }],
  },
  {
    label: "Asia",
    places: [
      { n: 7, city: "Kuala Lumpur", region: "Malaysia", lat: 3.14, lon: 101.69 },
      { n: 8, city: "Shanghai", region: "China", lat: 31.23, lon: 121.47 },
      { n: 9, city: "Singapore", region: "Singapore", lat: 1.35, lon: 103.82 },
    ],
  },
];

/** Whether Ryan has lived in a place, as opposed to the move planned next. */
export const hasLived = (place: Place) => place.movingIn === undefined;

export const placeCount = placeGroups.reduce(
  (sum, group) => sum + group.places.filter(hasLived).length,
  0
);

/** The US (whose places are listed by state) plus each country elsewhere, places lived only. */
export const countryCount =
  1 +
  new Set(
    placeGroups
      .filter((g) => g.label !== "United States")
      .flatMap((g) => g.places.filter(hasLived).map((p) => p.region))
  ).size;

export type Vehicle = {
  /** Model year, when known. */
  year?: number;
  name: string;
  trim?: string;
  /** Engine and output, as published by the manufacturer. */
  spec: string;
  /** Still in Ryan's garage, or one he has moved on from. */
  current: boolean;
  /** Path under /public. */
  image: string;
  alt: string;
  /** A short note under the specs, e.g. "Learned to ride on". */
  note?: string;
};

export const vehicles: Vehicle[] = [
  {
    year: 2020,
    name: "BMW X5",
    trim: "40i",
    spec: "3.0L turbo inline-6 · 335 hp",
    current: true,
    image: "/interests/bmw-x5.jpg",
    alt: "Ryan's 2020 BMW X5 40i parked in a snowy lot",
  },
  {
    year: 2017,
    name: "Kawasaki Ninja 650",
    spec: "649cc parallel twin",
    current: true,
    image: "/interests/kawasaki-ninja-650.jpg",
    alt: "Ryan's 2017 Kawasaki Ninja 650 in red and black, parked by a road",
  },
  {
    year: 2017,
    name: "Volkswagen Jetta GLI",
    trim: "Autobahn",
    spec: "2.0L turbo 4-cylinder · 210 hp",
    current: false,
    image: "/interests/vw-jetta-gli.jpg",
    alt: "Ryan's former red 2017 Volkswagen Jetta GLI Autobahn parked by a lake",
  },
  {
    name: "Harley-Davidson X350RA",
    spec: "353cc parallel twin",
    current: false,
    image: "/interests/harley-davidson-x350ra.jpg",
    alt: "The Harley-Davidson X350RA Ryan learned to ride on",
    note: "Learned to ride on",
  },
];

export const vehicleGroups = [
  { id: "current", label: "Current", vehicles: vehicles.filter((v) => v.current) },
  { id: "previously", label: "Previously", vehicles: vehicles.filter((v) => !v.current) },
];

/** Community roles, newest first. */
export type CommunityRole = { role: string; organization: string; period: string; detail: string };

export const communityRoles: CommunityRole[] = [
  {
    role: "Treasurer",
    organization: "Cardinal Meadow Court HOA",
    period: "Jan 2026 – present",
    detail:
      "Oversees the association's budget and supports maintenance and improvement projects, as a liaison between residents and the board. Served as Ex Officio from June 2025.",
  },
  {
    role: "Founder",
    organization: "Pakistan Initiative, Shanghai American School",
    period: "High school",
    detail: "Started a student charity raising donations for children at underprivileged schools in Pakistan.",
  },
];
