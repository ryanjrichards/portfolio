export type Place = {
  /** Number shown on the place card and its map pin. */
  n: number;
  city: string;
  region: string;
  lat: number;
  lon: number;
};

export type PlaceGroup = { label: string; places: Place[] };

/** Places Ryan has lived, grouped by part of the world. */
export const placeGroups: PlaceGroup[] = [
  {
    label: "United States",
    places: [
      { n: 1, city: "Glenmoore", region: "Pennsylvania", lat: 40.09, lon: -75.77 },
      { n: 2, city: "Ocean Beach", region: "New Jersey", lat: 39.97, lon: -74.07 },
      { n: 3, city: "Pittsburgh", region: "Pennsylvania", lat: 40.44, lon: -79.99 },
      { n: 4, city: "Ann Arbor", region: "Michigan", lat: 42.28, lon: -83.74 },
      { n: 5, city: "Cleveland", region: "Ohio", lat: 41.5, lon: -81.69 },
      { n: 6, city: "Jacksonville", region: "Florida", lat: 30.33, lon: -81.66 },
    ],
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

export const placeCount = placeGroups.reduce((sum, group) => sum + group.places.length, 0);

/** The US plus each country in Asia. */
export const countryCount =
  1 + new Set(placeGroups.find((g) => g.label === "Asia")?.places.map((p) => p.region)).size;

export type Vehicle = {
  /** Model year, when known. */
  year?: number;
  name: string;
  trim?: string;
  kind: "Car" | "SUV" | "Motorcycle";
  /** Engine and output, as published by the manufacturer. */
  spec: string;
  /** Still in Ryan's garage, or one he has moved on from. */
  current: boolean;
  /** Path under /public. */
  image: string;
  alt: string;
  /** Shown instead of the kind, e.g. "Learned to ride on". */
  note?: string;
};

export const vehicles: Vehicle[] = [
  {
    year: 2020,
    name: "BMW X5",
    trim: "40i",
    kind: "SUV",
    spec: "3.0L turbo inline-6 · 335 hp",
    current: true,
    image: "/interests/bmw-x5.jpg",
    alt: "Ryan's 2020 BMW X5 40i parked in a snowy lot",
  },
  {
    year: 2017,
    name: "Kawasaki Ninja 650",
    kind: "Motorcycle",
    spec: "649cc parallel twin",
    current: true,
    image: "/interests/kawasaki-ninja-650.jpg",
    alt: "Ryan's 2017 Kawasaki Ninja 650 in red and black, parked by a road",
  },
  {
    year: 2017,
    name: "Volkswagen Jetta GLI",
    trim: "Autobahn",
    kind: "Car",
    spec: "2.0L turbo 4-cylinder · 210 hp",
    current: false,
    image: "/interests/vw-jetta-gli.jpg",
    alt: "Ryan's former red 2017 Volkswagen Jetta GLI Autobahn parked by a lake",
  },
  {
    name: "Harley-Davidson X350RA",
    kind: "Motorcycle",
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
