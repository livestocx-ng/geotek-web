/**
 * A rough outline of Nigeria as [longitude, latitude] pairs, used to draw a dotted,
 * stylised map. It is hand-simplified and is not a surveyed boundary.
 * Plain data and maths only, so scripts/make-posters.mjs can import it under Node.
 */

const outline: [number, number][] = [
  [2.7, 6.4],
  [2.8, 9.0],
  [3.6, 10.2],
  [3.6, 11.7],
  [4.2, 13.5],
  [5.5, 13.9],
  [6.8, 13.1],
  [7.8, 13.3],
  [9.0, 12.8],
  [10.2, 13.3],
  [12.0, 13.2],
  [13.6, 13.7],
  [14.2, 12.4],
  [14.6, 11.5],
  [13.8, 11.0],
  [13.3, 10.0],
  [12.8, 8.8],
  [12.2, 8.3],
  [11.8, 7.0],
  [11.2, 6.6],
  [10.6, 7.0],
  [9.8, 6.8],
  [8.9, 5.8],
  [8.6, 4.8],
  [8.3, 4.5],
  [7.5, 4.4],
  [7.0, 4.4],
  [6.1, 4.3],
  [5.5, 5.2],
  [5.0, 5.9],
  [4.4, 6.3],
  [3.4, 6.4],
];

export const mapCentre = { lon: 8.65, lat: 9.1 };
export const mapSpan = { width: 12.4, height: 10 };

function inside(lon: number, lat: number) {
  let hit = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const [xi, yi] = outline[i];
    const [xj, yj] = outline[j];
    const crosses = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (crosses) hit = !hit;
  }
  return hit;
}

/** Map units: degrees from the centre, x east and y north. */
export function toMap(lon: number, lat: number): [number, number] {
  return [lon - mapCentre.lon, lat - mapCentre.lat];
}

/** Dot grid covering the outline, in map units. */
export function mapDots(step = 0.3): [number, number][] {
  const dots: [number, number][] = [];
  let row = 0;
  for (let lat = 4.2; lat <= 14; lat += step) {
    const shift = row % 2 === 0 ? 0 : step / 2;
    for (let lon = 2.6 + shift; lon <= 14.8; lon += step) {
      if (inside(lon, lat)) dots.push(toMap(lon, lat));
    }
    row += 1;
  }
  return dots;
}

export type MarkerRisk = "low" | "medium" | "high";

/** Sample markers. Positions and risk levels are illustrative, not live data. */
export const mapMarkers: { lon: number; lat: number; risk: MarkerRisk }[] = [
  { lon: 12.4, lat: 9.4, risk: "high" },
  { lon: 5.3, lat: 12.9, risk: "high" },
  { lon: 13.1, lat: 11.9, risk: "high" },
  { lon: 9.8, lat: 10.4, risk: "medium" },
  { lon: 8.5, lat: 11.9, risk: "medium" },
  { lon: 6.4, lat: 9.6, risk: "medium" },
  { lon: 11.0, lat: 8.0, risk: "medium" },
  { lon: 7.0, lat: 6.2, risk: "low" },
  { lon: 8.4, lat: 5.6, risk: "low" },
  { lon: 3.6, lat: 7.0, risk: "low" },
  { lon: 4.6, lat: 8.4, risk: "low" },
  { lon: 7.4, lat: 9.0, risk: "low" },
  { lon: 5.9, lat: 6.6, risk: "low" },
  { lon: 9.4, lat: 7.6, risk: "low" },
  { lon: 7.6, lat: 11.0, risk: "low" },
  { lon: 10.9, lat: 11.6, risk: "low" },
];

export const riskColour: Record<MarkerRisk, string> = {
  low: "#3fe8cf",
  medium: "#a9d4ff",
  high: "#ffb224",
};
