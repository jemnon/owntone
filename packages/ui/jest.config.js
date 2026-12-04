import { createReactConfig } from "@owntone/jest-config/react";

export default createReactConfig({
  setupFilesAfterEnv: ["<rootDir>/src/test/setup.ts"],
  testPathIgnorePatterns: ["/node_modules/", "\\.stories\\.tsx$"],
});
