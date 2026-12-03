import { defineConfig } from "@pandacss/dev";
import { owntonePreset } from "@owntone/panda-preset";

export default defineConfig({
  presets: ["@pandacss/preset-base", owntonePreset],
  preflight: true,
  jsxFramework: "react",
  // Extract styles from this app and from the @owntone/ui components it renders.
  include: ["./src/**/*.{ts,tsx}", "../../packages/ui/src/**/*.{ts,tsx}"],
  exclude: ["../../packages/ui/src/**/*.stories.tsx", "../../packages/ui/src/foundations/**"],
  importMap: "@owntone/styled-system",
  outdir: "../../packages/styled-system/generated",
  outExtension: "js",
  // Components pass recipe variants through props, so ship every recipe variant.
  staticCss: { recipes: "*" },
});
