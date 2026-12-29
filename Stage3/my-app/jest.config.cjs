// .cjs faylında import işləmir, ona görə require istifadə olunur
// eslint-disable-next-line @typescript-eslint/no-require-imports
const nextJest = require("next/jest.js");

// next.config.ts və SWC transformunu Jest üçün avtomatik qoşur
const createJestConfig = nextJest({ dir: "./" });

/** @type {import('jest').Config} */
const config = {
  // DOM yoxdur: yalnız məntiq test olunur
  testEnvironment: "node",
  // Watchman-dan asılı olmayaq: quraşdırılması xarab olan kompüterdə xəta verir
  watchman: false,
  testMatch: ["**/__tests__/**/*.test.ts", "**/__tests__/**/*.test.tsx"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },
};

module.exports = createJestConfig(config);
