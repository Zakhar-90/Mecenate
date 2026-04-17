// Система отступов (8px базовая единица)
export const spacing = {
  none: 0,
  xs: 4, // 0.5x
  sm: 8, // 1x (базовый)
  md: 12, // 1.5x
  base: 16, // 2x
  lg: 20, // 2.5x
  xl: 24, // 3x
  "2xl": 32, // 4x
  "3xl": 40, // 5x
  "4xl": 48, // 6x
} as const;

export type SpacingKeys = keyof typeof spacing;
