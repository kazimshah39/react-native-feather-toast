module.exports = {
  watchman: false,
  projects: ["ios", "android"].map((platform) => ({
    displayName: platform,
    preset: `jest-expo/${platform}`,
    testMatch: ["<rootDir>/tests/**/*.test.tsx"],
  })),
};
