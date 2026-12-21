export type Place = {
  /** Shorter name for the map label, when the card's name is too long to fit beside the pin. */
  mapName?: string;
  /** Which side of the pin its map label sits on, chosen by hand to stay clear of other labels. */
  labelSide?: "left" | "right" | "above" | "below";
  /** Year of a planned move. Set only for a place Ryan has not lived in yet. */
  movingIn?: number;
  city: string;
  region: string;
  lat: number;
  lon: number;
};

export type PlaceGroup = { label: string; places: Place[] };

/**
 * Places Ryan has lived, and the next one, grouped by part of the world. The page shows no order:
 * each pin on the map is labelled with its city instead.
 */
export const placeGroups: PlaceGroup[] = [
  {
    label: "United States",
    places: [
      { city: "Greater Philadelphia", mapName: "Philadelphia", labelSide: "below", region: "Pennsylvania", lat: 39.95, lon: -75.17 },
      { city: "Ocean Beach", labelSide: "right", region: "New Jersey", lat: 39.97, lon: -74.07 },
      { city: "Pittsburgh", labelSide: "below", region: "Pennsylvania", lat: 40.44, lon: -79.99 },
      { city: "Ann Arbor", labelSide: "left", region: "Michigan", lat: 42.28, lon: -83.74 },
      { city: "Greater Cleveland", mapName: "Cleveland", labelSide: "right", region: "Ohio", lat: 41.5, lon: -81.69 },
      { movingIn: 2027, city: "Metro Jacksonville", mapName: "Jacksonville", labelSide: "right", region: "Florida", lat: 30.33, lon: -81.66 },
    ],
  },
  {
    label: "Europe",
    places: [{ city: "London", labelSide: "left", region: "United Kingdom", lat: 51.51, lon: -0.13 }],
  },
  {
    label: "Asia",
    places: [
      { city: "Kuala Lumpur", labelSide: "left", region: "Malaysia", lat: 3.14, lon: 101.69 },
      { city: "Shanghai", labelSide: "right", region: "China", lat: 31.23, lon: 121.47 },
      { city: "Singapore", labelSide: "right", region: "Singapore", lat: 1.35, lon: 103.82 },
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

export type VehiclePhoto = {
  /** Path under /public. */
  src: string;
  alt: string;
  /** Optional object-position value for non-centered crops. */
  position?: string;
};

export type Vehicle = {
  /** Model year, when known. */
  year?: number;
  name: string;
  trim?: string;
  /** Engine and output, as published by the manufacturer. */
  spec: string;
  /** Still in Ryan's garage, or one he has moved on from. */
  current: boolean;
  /** Ordered photos; the first photo is shown first and used for Open Graph. */
  photos: [VehiclePhoto, ...VehiclePhoto[]];
  /** A short note shown with the year, e.g. "Learned to ride on". */
  note?: string;
};

export const vehicles: Vehicle[] = [
  {
    year: 2020,
    name: "BMW X5",
    trim: "40i",
    spec: "3.0L turbo inline-6 · 335 hp",
    current: true,
    photos: [
      {
        src: "/interests/bmw-x5.jpg",
        alt: "Ryan's 2020 BMW X5 40i parked in a snowy lot",
      },
      {
        src: "/interests/bmw-x5-sunset.jpg",
        alt: "Ryan's 2020 BMW X5 40i parked in a lot at sunset",
      },
      {
        src: "/interests/bmw-x5-snow-rear.jpg",
        alt: "Rear view of Ryan's 2020 BMW X5 40i in fresh snow",
      },
    ],
  },
  {
    year: 2017,
    name: "Kawasaki Ninja 650",
    spec: "649cc parallel twin",
    current: true,
    photos: [
      {
        src: "/interests/kawasaki-ninja-650.jpg",
        alt: "Ryan's 2017 Kawasaki Ninja 650 in red and black, parked by a road",
      },
    ],
  },
  {
    year: 2017,
    name: "Volkswagen Jetta GLI",
    trim: "Autobahn",
    spec: "2.0L turbo 4-cylinder · 210 hp",
    current: false,
    photos: [
      {
        src: "/interests/vw-jetta-gli.jpg",
        alt: "Ryan's former red 2017 Volkswagen Jetta GLI Autobahn parked by a lake",
      },
    ],
  },
  {
    name: "Harley-Davidson X350RA",
    spec: "353cc parallel twin",
    current: false,
    photos: [
      {
        src: "/interests/harley-davidson-x350ra.jpg",
        alt: "The Harley-Davidson X350RA Ryan learned to ride on",
      },
    ],
    note: "Learned to ride on",
  },
  {
    year: 2006,
    name: "BMW 325i",
    spec: "3.0L inline-6 · 215 hp",
    current: false,
    photos: [
      {
        src: "/interests/bmw-325i.jpg",
        alt: "Black 2006 BMW 325i sedan Ryan learned to drive in, front three-quarter view",
        position: "48% 58%",
      },
      {
        src: "/interests/bmw-325i-rear.jpg",
        alt: "Rear three-quarter view of the black 2006 BMW 325i sedan Ryan learned to drive in",
      },
    ],
    note: "Learned to drive in",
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
