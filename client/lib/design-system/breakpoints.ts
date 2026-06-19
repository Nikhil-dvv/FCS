export const breakpoints = {
  mobile: 480,
  tablet: 768,
  navigation: 1024,
  laptop: 1024,
  desktop: 1440,
} as const;

export type BreakpointName = keyof typeof breakpoints;
