import { breakpoints } from "./breakpoints";

export const container = {
  maxWidth: {
    desktop: 1440,
    laptop: 1280,
    tablet: "100%",
    mobile: "100%",
  },
  padding: {
    desktop: 40,
    laptop: 32,
    tablet: 24,
    mobile: 20,
    compactMobile: 16,
  },
  breakpoints,
} as const;
