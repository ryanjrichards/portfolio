export type Place = { city: string; region: string };

export type PlaceGroup = { label: string; places: Place[] };

/** Places Ryan has lived, grouped by part of the world. */
export const placeGroups: PlaceGroup[] = [
  {
    label: "United States",
    places: [
      { city: "Glenmoore", region: "Pennsylvania" },
      { city: "Ocean Beach", region: "New Jersey" },
      { city: "Pittsburgh", region: "Pennsylvania" },
      { city: "Ann Arbor", region: "Michigan" },
      { city: "Cleveland", region: "Ohio" },
      { city: "Jacksonville", region: "Florida" },
    ],
  },
  {
    label: "Asia",
    places: [
      { city: "Kuala Lumpur", region: "Malaysia" },
      { city: "Shanghai", region: "China" },
      { city: "Singapore", region: "Singapore" },
    ],
  },
];

export const placeCount = placeGroups.reduce((sum, group) => sum + group.places.length, 0);

/** The US plus each country in Asia. */
export const countryCount =
  1 + new Set(placeGroups.find((g) => g.label === "Asia")?.places.map((p) => p.region)).size;

export type Vehicle = {
  name: string;
  kind: "Car" | "Motorcycle";
  /** Path under /public. */
  image: string;
  alt: string;
  /** Shown under the name instead of the kind, e.g. for a vehicle he no longer owns. */
  note?: string;
};

export const vehicles: Vehicle[] = [
  {
    name: "BMW X5",
    kind: "Car",
    image: "/interests/bmw-x5.jpg",
    alt: "Ryan's BMW X5",
  },
  {
    name: "Kawasaki Ninja 650",
    kind: "Motorcycle",
    image: "/interests/kawasaki-ninja-650.jpg",
    alt: "Ryan's Kawasaki Ninja 650",
  },
  {
    name: "Harley-Davidson X350RA",
    kind: "Motorcycle",
    image: "/interests/harley-davidson-x350ra.jpg",
    alt: "The Harley-Davidson X350RA Ryan learned to ride on",
    note: "Learned to ride on",
  },
  {
    name: "Volkswagen Jetta GLI",
    kind: "Car",
    image: "/interests/vw-jetta-gli.jpg",
    alt: "Ryan's former Volkswagen Jetta GLI",
    note: "Previously owned",
  },
];
