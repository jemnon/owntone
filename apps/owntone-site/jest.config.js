import { createReactConfig } from "@owntone/jest-config/react";

export default createReactConfig({
  roots: ["<rootDir>/src", "<rootDir>/worker"],
  setupFilesAfterEnv: ["<rootDir>/src/test/setup.ts"],
});
