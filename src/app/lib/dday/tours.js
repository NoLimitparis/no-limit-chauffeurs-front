import tours from "./tours.json";

export const ddaySlugs = Object.keys(tours);

export function getDdayTour(slug) {
  return Object.hasOwn(tours, slug) ? tours[slug] : null;
}

export const ddayPath = (slug) => `/dday/${slug}`;
