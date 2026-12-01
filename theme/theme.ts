import {
  Button,
  createTheme,
  defaultVariantColorsResolver,
  type MantineColorsTuple,
  type VariantColorsResolver,
} from "@mantine/core";

/** Palette. The same values are exposed as CSS variables in app/globals.css. */
export const tokens = {
  ink: "#050e1a",
  inkRaised: "#0a1828",
  paper: "#f4f7f7",
  water: "#1767d2",
  aqua: "#3fe8cf",
  amber: "#ffb224",
  onInk: "#eef4f6",
} as const;

const ink: MantineColorsTuple = [
  "#eef4f6",
  "#d5e0e6",
  "#a9bcc8",
  "#7b96a8",
  "#56758b",
  "#3a5870",
  "#243f57",
  "#11253a",
  "#0a1828",
  "#050e1a",
];

const water: MantineColorsTuple = [
  "#e8f1fd",
  "#cfe1fa",
  "#a0c3f3",
  "#6ea2ec",
  "#4788e6",
  "#2d76e0",
  "#1767d2",
  "#0f55b3",
  "#0b4696",
  "#07357a",
];

const aqua: MantineColorsTuple = [
  "#e3fdf8",
  "#c4faf0",
  "#96f5e3",
  "#69efd7",
  "#3fe8cf",
  "#22d3ba",
  "#12aa96",
  "#0c8576",
  "#08635a",
  "#04453f",
];

const amber: MantineColorsTuple = [
  "#fff6e0",
  "#ffeabf",
  "#ffd98a",
  "#ffc654",
  "#ffb224",
  "#f09a05",
  "#c57c02",
  "#996003",
  "#744905",
  "#553604",
];

/**
 * Four button variants used across the site:
 * signal (aqua, the main action), ink (dark, for light sections),
 * ghost (outline on dark), line (outline on light).
 */
const variantColorResolver: VariantColorsResolver = (input) => {
  switch (input.variant) {
    case "signal":
      return {
        background: tokens.aqua,
        hover: "#69efd7",
        color: tokens.ink,
        border: "1px solid transparent",
      };
    case "ink":
      return {
        background: tokens.ink,
        hover: "#11253a",
        color: tokens.onInk,
        border: "1px solid transparent",
      };
    case "ghost":
      return {
        background: "transparent",
        hover: "rgba(238, 244, 246, 0.1)",
        color: tokens.onInk,
        border: "1px solid rgba(238, 244, 246, 0.34)",
      };
    case "line":
      return {
        background: "transparent",
        hover: "rgba(5, 14, 26, 0.06)",
        color: tokens.ink,
        border: "1px solid rgba(5, 14, 26, 0.24)",
      };
    default:
      return defaultVariantColorsResolver(input);
  }
};

export const theme = createTheme({
  primaryColor: "water",
  primaryShade: 6,
  white: "#ffffff",
  black: tokens.ink,
  colors: { ink, water, aqua, amber },
  variantColorResolver,
  fontFamily: "var(--font-text), system-ui, sans-serif",
  headings: {
    fontFamily: "var(--font-display), system-ui, sans-serif",
    fontWeight: "500",
  },
  defaultRadius: "md",
  cursorType: "pointer",
  components: {
    Button: Button.extend({
      defaultProps: { radius: "xl", size: "md" },
    }),
  },
  other: tokens,
});
