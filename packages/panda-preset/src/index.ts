import { definePreset } from "@pandacss/dev";
import {
  breakpoints,
  controlSizes,
  fonts,
  primitives,
  px,
  radii,
  semanticColors,
  shadows,
  spacing,
  textStyles,
  webTextStyles,
} from "./tokens";
import { recipes, slotRecipes } from "./recipes";

type TokenTree = { [key: string]: { value: string } | TokenTree };

const colorTokens: TokenTree = Object.fromEntries(
  Object.entries(primitives).map(([group, shades]) => [
    group,
    Object.fromEntries(Object.entries(shades).map(([shade, value]) => [shade, { value }])),
  ]),
);

/** "cream.50" -> "{colors.cream.50}", "white" -> "{colors.white}" */
const ref = (path: string) => `{colors.${path}}`;

const semanticColorTokens = Object.fromEntries(
  Object.entries(semanticColors).map(([group, entries]) => [
    group,
    Object.fromEntries(
      Object.entries(entries).map(([name, { light, dark }]) => [
        name,
        { value: { base: ref(light), _light: ref(light), _dark: ref(dark) } },
      ]),
    ),
  ]),
);

const textStyleTokens = Object.fromEntries(
  Object.entries({ ...textStyles, ...webTextStyles }).map(([name, style]) => [
    name,
    {
      value: {
        fontFamily: style.font,
        fontSize: px(style.size),
        fontWeight: String(style.weight),
        lineHeight: style.lineHeight < 4 ? String(style.lineHeight) : px(style.lineHeight),
        letterSpacing: style.tracking === 0 ? "0" : `${style.tracking / 100}em`,
        ...("uppercase" in style && style.uppercase ? { textTransform: "uppercase" } : {}),
      },
    },
  ]),
);

export const owntonePreset = definePreset({
  name: "owntone",
  conditions: {
    extend: {
      light: "[data-theme=light] &",
      dark: "[data-theme=dark] &",
      pressed: "&:is(:active, [data-pressed])",
      checked: "&:is(:checked, [data-checked], [aria-checked=true], [data-state=checked])",
      invalid: "&:is([aria-invalid=true], [data-invalid])",
    },
  },
  globalCss: {
    "html, body": {
      bg: "bg.canvas",
      color: "text.primary",
      fontFamily: "body",
      WebkitFontSmoothing: "antialiased",
      MozOsxFontSmoothing: "grayscale",
      textRendering: "optimizeLegibility",
    },
    "*:focus-visible": {
      outline: "2px solid token(colors.accent.default)",
      outlineOffset: "2px",
    },
  },
  theme: {
    extend: {
      breakpoints,
      tokens: {
        colors: colorTokens,
        fonts: {
          display: { value: fonts.display },
          body: { value: fonts.body },
          system: { value: fonts.system },
        },
        fontWeights: {
          regular: { value: "400" },
          medium: { value: "500" },
          semibold: { value: "600" },
          bold: { value: "700" },
        },
        spacing: Object.fromEntries(spacing.map((value) => [String(value), { value: px(value) }])),
        radii: Object.fromEntries(
          Object.entries(radii).map(([name, value]) => [name, { value: px(value) }]),
        ),
        sizes: {
          full: { value: "100%" },
          min: { value: "min-content" },
          max: { value: "max-content" },
          fit: { value: "fit-content" },
          screenW: { value: "100vw" },
          screenH: { value: "100dvh" },
          control: Object.fromEntries(
            Object.entries(controlSizes).map(([name, value]) => [name, { value: px(value) }]),
          ),
          content: { value: px(1360) },
          prose: { value: px(760) },
        },
        shadows: Object.fromEntries(
          Object.entries(shadows).map(([name, value]) => [name, { value }]),
        ),
        blurs: {
          glass: { value: "16px" },
        },
        durations: {
          fast: { value: "120ms" },
          normal: { value: "200ms" },
        },
        easings: {
          standard: { value: "cubic-bezier(0.2, 0, 0, 1)" },
        },
      },
      semanticTokens: {
        colors: semanticColorTokens,
      },
      textStyles: textStyleTokens,
      recipes,
      slotRecipes,
    },
  },
});

export default owntonePreset;
export * from "./tokens";
