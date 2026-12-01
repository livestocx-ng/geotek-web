/**
 * The layered column in the survey scene and its poster.
 * Ids match content/site.ts (surveyPage.column.layers).
 * Plain data only, so scripts/make-posters.mjs can import it under Node.
 */

export type StrataId = "overburden" | "weathered" | "aquifer" | "fresh";

export const strataColours: Record<StrataId, string> = {
  overburden: "#a8957a",
  weathered: "#56758b",
  aquifer: "#3fe8cf",
  fresh: "#1e3a55",
};

/** Relative thickness of each layer, top to bottom. Illustrative, not measured. */
export const strataLayers: { id: StrataId; height: number }[] = [
  { id: "overburden", height: 0.55 },
  { id: "weathered", height: 1.05 },
  { id: "aquifer", height: 0.85 },
  { id: "fresh", height: 1.15 },
];
