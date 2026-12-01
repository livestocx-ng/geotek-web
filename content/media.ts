/**
 * Every media slot on the site. Components read slots from here and never hold a path.
 *
 * To swap in real media: replace the file in public/media (or change `src`), update `alt`,
 * and set `placeholder` to false. The "Placeholder" tag on the page disappears with it.
 */

export type ImageSlot = {
  kind: "image";
  src: string;
  alt: string;
  width: number;
  height: number;
  placeholder: boolean;
};

export type VideoSlot = {
  kind: "video";
  src: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
  placeholder: boolean;
};

export type MediaSlot = ImageSlot | VideoSlot;

export const media = {
  /** Home, "Know which water points are working". Muted loop. */
  monitoringLoop: {
    kind: "video",
    src: "/media/monitoring-loop.mp4",
    poster: "/media/monitoring.jpg",
    alt: "Water running from a handpump fitted with a sensor.",
    width: 1152,
    height: 864,
    placeholder: true,
  },
  /** Home, "Go from a field survey to a drill decision". */
  groundwater: {
    kind: "image",
    src: "/media/groundwater.jpg",
    alt: "Survey electrodes and cable laid across open ground.",
    width: 1152,
    height: 864,
    placeholder: true,
  },
  /** Company page, field operations. */
  field: {
    kind: "image",
    src: "/media/field.jpg",
    alt: "A drilling rig set up on a borehole site.",
    width: 1280,
    height: 720,
    placeholder: true,
  },
} satisfies Record<string, MediaSlot>;

/** Still frames shown in place of the 3D scenes when motion is reduced or WebGL is missing. */
export const posters = {
  hero: "/media/hero-poster.svg",
  strata: "/media/strata-poster.svg",
  map: "/media/map-poster.svg",
} as const;

/**
 * Partner and press logos. Set a path (for example "/media/logos/bbc.svg") once a
 * licensed file is in public/media/logos. Until then the name is set in type.
 */
export const logos: Record<string, string | null> = {
  swarovski: null,
  bbc: null,
};
