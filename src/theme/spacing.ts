import { radii } from "./radii";

// Spacing scale (px)
export const spacing = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,

  // ✅ Backward-compatible keys used in screens
  base: 16,
};

// ✅ Many screens already import { radius } from "theme/spacing".
// Keep this alias to avoid red TS errors.
export const radius = {
  sm: radii.sm,
  md: radii.md,
  lg: radii.lg,
  xl: radii.xl,
  full: radii.pill,
};
