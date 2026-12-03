import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

/**
 * Shared Jest preset for React + TypeScript apps built with Vite.
 * Uses @swc/jest for fast TS/TSX transforms and jsdom as the environment.
 *
 * @param {import("jest").Config} [overrides]
 * @returns {import("jest").Config}
 */
export function createReactConfig(overrides = {}) {
  return {
    testEnvironment: "jsdom",
    roots: ["<rootDir>/src"],
    testMatch: ["**/*.test.{ts,tsx}"],
    transform: {
      "^.+\\.(t|j)sx?$": [
        require.resolve("@swc/jest"),
        {
          jsc: {
            parser: { syntax: "typescript", tsx: true },
            transform: { react: { runtime: "automatic" } },
          },
        },
      ],
    },
    moduleNameMapper: {
      "\\.(css|less|scss|sass)$": require.resolve("./style-mock.cjs"),
      "\\.(svg|png|jpe?g|gif|webp|avif|ico)$": require.resolve("./file-mock.cjs"),
      "^@/(.*)$": "<rootDir>/src/$1",
    },
    setupFilesAfterEnv: [],
    collectCoverageFrom: ["src/**/*.{ts,tsx}", "!src/**/*.d.ts", "!src/routeTree.gen.ts"],
    ...overrides,
  };
}
