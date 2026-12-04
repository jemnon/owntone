import { defineConfig } from "@pandacss/dev";
import { owntonePreset } from "@owntone/panda-preset";

/** CSS extraction for Storybook (and anything else that renders @owntone/ui in isolation). */
export default defineConfig({
  presets: ["@pandacss/preset-base", owntonePreset],
  preflight: true,
  jsxFramework: "react",
  include: ["./src/**/*.{ts,tsx}", "./.storybook/**/*.{ts,tsx}"],
  exclude: [],
  importMap: "@owntone/styled-system",
  outdir: "../styled-system/generated",
  outExtension: "js",
  staticCss: { recipes: "*", css: [{ properties: { textStyle: ["*"] } }] },
});
