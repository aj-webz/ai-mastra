export const normalize = (s: string): string =>
  s.toLowerCase().replace(/[^a-z0-9 ]/g, "").trim();