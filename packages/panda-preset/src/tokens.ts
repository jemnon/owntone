/**
 * Owntone design tokens, transcribed from the Owntone · Design System Figma file
 * (Foundations page). This module is plain data so it can feed both the Panda preset
 * and the Storybook foundation docs.
 */

/** Raw palette. Never design with these directly; use the semantic tokens. */
export const primitives = {
  indigo: {
    950: "#170F33",
    900: "#221849",
    800: "#2F2463",
    600: "#4A3F7A",
    500: "#6B6190",
    300: "#9C93C0",
    200: "#B9B0D9",
    100: "#E7E3F4",
    "950a40": "rgba(23, 15, 51, 0.4)",
    "950a12": "rgba(23, 15, 51, 0.12)",
  },
  cream: {
    50: "#FBF6EC",
    100: "#F4ECDC",
    200: "#E8DCC4",
    300: "#D6C6A6",
  },
  orange: {
    100: "#FDE6D8",
    200: "#FBD3BC",
    500: "#F2671F",
    // Logo mark on light backgrounds (Brand page: "On light backgrounds: Orange 600 #D9501A").
    600: "#D9501A",
    700: "#B5470F",
  },
  yellow: {
    100: "#FDF1C7",
    200: "#FCE39A",
    400: "#F5B700",
    700: "#8A6700",
  },
  teal: {
    100: "#D2F0EC",
    200: "#A6E1DA",
    500: "#00A39A",
    700: "#00726B",
  },
  magenta: {
    200: "#F7C3DD",
    500: "#E5007E",
  },
  blue: { 500: "#2A6FDB" },
  green: { 500: "#3AA757" },
  red: { 500: "#D7263D" },
  white: {
    DEFAULT: "#FFFFFF",
    a72: "rgba(255, 255, 255, 0.72)",
    a40: "rgba(255, 255, 255, 0.4)",
    a16: "rgba(255, 255, 255, 0.16)",
  },
  black: { DEFAULT: "#000000" },
} as const;

type SemanticColor = { light: string; dark: string; description?: string };

/**
 * Semantic color tokens. `light` / `dark` reference primitives as `group.shade`.
 * Every fill and stroke in the kit binds to these.
 */
export const semanticColors = {
  brand: {
    mark: {
      light: "orange.600",
      dark: "orange.500",
      description: "Logo mark: Orange 600 on light, Orange 500 on dark",
    },
    wordmark: { light: "indigo.950", dark: "cream.50", description: "Logo wordmark: ink / cream" },
  },
  bg: {
    canvas: { light: "cream.50", dark: "indigo.950", description: "Page background" },
    surface: { light: "cream.100", dark: "indigo.900", description: "Grouped / recessed surfaces" },
    raised: { light: "white", dark: "indigo.800", description: "Cards, inputs, sheets" },
    inverse: { light: "indigo.950", dark: "cream.50" },
    session: { light: "indigo.950", dark: "indigo.950", description: "Always night" },
  },
  text: {
    primary: { light: "indigo.950", dark: "cream.50" },
    secondary: { light: "indigo.500", dark: "indigo.200" },
    tertiary: { light: "indigo.300", dark: "indigo.500" },
    inverse: { light: "cream.50", dark: "indigo.950" },
    accent: { light: "orange.700", dark: "orange.500" },
    onAccent: { light: "indigo.950", dark: "indigo.950" },
  },
  line: {
    default: { light: "cream.200", dark: "indigo.800" },
    strong: { light: "cream.300", dark: "indigo.600" },
  },
  accent: {
    default: { light: "orange.500", dark: "orange.500" },
    pressed: { light: "orange.700", dark: "orange.700" },
    soft: { light: "orange.100", dark: "indigo.800" },
    muted: { light: "orange.100", dark: "orange.700" },
  },
  glass: {
    fill: { light: "white.a40", dark: "white.a16" },
    stroke: { light: "white.a72", dark: "white.a16" },
  },
  scrim: {
    DEFAULT: { light: "indigo.950a40", dark: "indigo.950a40" },
  },
  harmonic: {
    1: { light: "orange.500", dark: "orange.500" },
    2: { light: "yellow.400", dark: "yellow.400" },
    3: { light: "teal.500", dark: "teal.500" },
  },
  feedback: {
    inTune: { light: "teal.500", dark: "teal.500" },
    near: { light: "yellow.400", dark: "yellow.400" },
    off: { light: "magenta.500", dark: "magenta.500" },
  },
  track: {
    hum: { light: "orange.500", dark: "orange.500" },
    breathe: { light: "teal.500", dark: "teal.500" },
    sing: { light: "magenta.500", dark: "magenta.500" },
    sleep: { light: "blue.500", dark: "blue.500" },
  },
  reward: {
    gold: { light: "yellow.400", dark: "yellow.400" },
    soft: { light: "yellow.100", dark: "indigo.800" },
    strong: { light: "yellow.700", dark: "yellow.400" },
  },
  status: {
    success: { light: "green.500", dark: "green.500" },
    warning: { light: "yellow.400", dark: "yellow.400" },
    error: { light: "red.500", dark: "red.500" },
  },
} as const satisfies Record<string, Record<string, SemanticColor>>;

export const fonts = {
  display: "'Unbounded Variable', 'Unbounded', ui-sans-serif, system-ui, sans-serif",
  body: "'Outfit Variable', 'Outfit', ui-sans-serif, system-ui, sans-serif",
  system: "'Inter Variable', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
} as const;

type TextStyle = {
  font: keyof typeof fonts;
  /** px */
  size: number;
  weight: 400 | 500 | 600 | 700;
  /** px, or a unitless multiplier when < 4 */
  lineHeight: number;
  /** percent of font size, as Figma shows it */
  tracking: number;
  uppercase?: boolean;
  description?: string;
};

/** App type scale (maps to iOS Dynamic Type). */
export const textStyles = {
  "display.xl": { font: "display", size: 44, weight: 700, lineHeight: 50, tracking: -1 },
  largeTitle: { font: "display", size: 34, weight: 600, lineHeight: 41, tracking: -1 },
  title1: { font: "display", size: 28, weight: 600, lineHeight: 34, tracking: -0.5 },
  title2: { font: "display", size: 22, weight: 600, lineHeight: 28, tracking: -0.5 },
  title3: { font: "body", size: 20, weight: 600, lineHeight: 25, tracking: 0 },
  headline: { font: "body", size: 17, weight: 600, lineHeight: 22, tracking: 0 },
  body: { font: "body", size: 17, weight: 400, lineHeight: 24, tracking: 0 },
  "body.emphasized": { font: "body", size: 17, weight: 500, lineHeight: 24, tracking: 0 },
  callout: { font: "body", size: 16, weight: 400, lineHeight: 21, tracking: 0 },
  subheadline: { font: "body", size: 15, weight: 400, lineHeight: 20, tracking: 0 },
  footnote: { font: "body", size: 13, weight: 400, lineHeight: 18, tracking: 0 },
  caption1: { font: "body", size: 12, weight: 500, lineHeight: 16, tracking: 0 },
  caption2: { font: "body", size: 11, weight: 600, lineHeight: 13, tracking: 6 },
  "numeric.l": { font: "display", size: 56, weight: 700, lineHeight: 60, tracking: -2 },
  "numeric.m": { font: "display", size: 28, weight: 700, lineHeight: 32, tracking: -1 },
  "system.barButton": { font: "system", size: 17, weight: 400, lineHeight: 22, tracking: 0 },
  "system.control": { font: "system", size: 15, weight: 500, lineHeight: 20, tracking: 0 },
  "system.tabLabel": { font: "system", size: 10, weight: 500, lineHeight: 12, tracking: 0 },
} as const satisfies Record<string, TextStyle>;

/** Web-only styles used by owntone.app (Owntone · Website Figma file). */
export const webTextStyles = {
  "web.hero": {
    font: "display",
    size: 84,
    weight: 600,
    lineHeight: 1.02,
    tracking: -3,
    description: "Landing hero (desktop)",
  },
  "web.heroCompact": {
    font: "display",
    size: 42,
    weight: 600,
    lineHeight: 1.04,
    tracking: -3,
    description: "Landing hero (mobile)",
  },
  "web.pageTitle": {
    font: "display",
    size: 56,
    weight: 600,
    lineHeight: 1.05,
    tracking: -2,
    description: "Legal page title (desktop)",
  },
  "web.pageTitleCompact": {
    font: "display",
    size: 34,
    weight: 600,
    lineHeight: 1.05,
    tracking: -2,
    description: "Legal page title (mobile)",
  },
  "web.lead": {
    font: "body",
    size: 21,
    weight: 400,
    lineHeight: 1.5,
    tracking: 0,
    description: "Landing intro",
  },
  "web.intro": {
    font: "body",
    size: 19,
    weight: 400,
    lineHeight: 24,
    tracking: 0,
    description: "Legal page intro (desktop)",
  },
  "web.overline": {
    font: "body",
    size: 11,
    weight: 600,
    lineHeight: 13,
    tracking: 8,
    uppercase: true,
    description: "Section kicker, e.g. LEGAL",
  },
} as const satisfies Record<string, TextStyle>;

/** 4-point spacing grid, keyed by its px value (`space/16` in Figma is `16`). */
export const spacing = [0, 2, 4, 8, 10, 12, 14, 16, 20, 24, 32, 40, 48, 56, 64, 72, 88] as const;

/** px. Liquid Glass shapes are concentric: inner radius = outer radius - inset. */
export const radii = {
  xs: 8,
  sm: 12,
  md: 18,
  lg: 28,
  xl: 36,
  device: 55,
  pill: 9999,
} as const;

/** Control heights, px. */
export const controlSizes = { sm: 34, md: 44, lg: 52 } as const;

export const shadows = {
  raised: "0 1px 2px rgba(23, 15, 51, 0.06), 0 4px 16px rgba(23, 15, 51, 0.08)",
  floating: "0 12px 32px rgba(23, 15, 51, 0.14)",
  glass: "0 4px 16px rgba(23, 15, 51, 0.1)",
  control: "0 4px 8px rgba(23, 15, 51, 0.1)",
  knob: "0 2px 6px rgba(23, 15, 51, 0.18)",
} as const;

export const breakpoints = {
  sm: "480px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
} as const;

export const px = (value: number) => `${value / 16}rem`;
