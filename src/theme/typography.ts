export const typography = {
  // Размеры шрифтов
  sizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 30,
    "4xl": 36,
  },

  // Жирность
  weights: {
    regular: "400" as const,
    medium: "500" as const,
    semibold: "600" as const,
    bold: "700" as const,
  },

  // Высота строк
  lineHeights: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },

  // Семейства шрифтов
  fonts: {
    regular: "System",
    medium: "System",
    semibold: "System",
    bold: "System",
  },
} as const;
