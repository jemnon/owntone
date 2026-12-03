import { defineConfig } from "@pandacss/dev";
import { owntonePreset } from "@owntone/panda-preset";

/**
 * Generates the shared styled-system runtime only (no CSS extraction here).
 * Apps and Storybook import from `@owntone/styled-system/*` and run their own
 * Panda PostCSS step with the same preset to emit CSS for what they use.
 */
export default defineConfig({
  presets: ["@pandacss/preset-base", owntonePreset],
  preflight: true,
  jsxFramework: "react",
  include: [],
  outdir: "generated",
  outExtension: "js",
  importMap: "@owntone/styled-system",
  strictTokens: false,
});
