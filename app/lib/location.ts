/**
 * Where Ryan is based: the one place to change it. Every page, the schema
 * address and the press bio read it from here. Past roles keep their own
 * locations, as they were.
 *
 * After the move in mid-2027, set BASE_LOCATION to Metro Jacksonville,
 * Florida, and update public/llms.txt and public/llms-full.txt to match.
 */
export const BASE_LOCATION = {
  locality: "Greater Cleveland",
  region: "Ohio",
  label: "Greater Cleveland, Ohio",
} as const;

/** The planned move, as the site names it before and after it happens. */
export const NEXT_LOCATION = {
  locality: "Metro Jacksonville",
  region: "Florida",
  label: "Metro Jacksonville, Florida",
  year: 2027,
} as const;
