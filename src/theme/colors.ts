// Цветовая палитра из Figma дизайна
export const colors = {
  // Primary
  primary: "#6366F1", // Индиго
  primaryLight: "#818CF8",
  primaryDark: "#4F46E5",

  // Secondary
  secondary: "#8B5CF6", // Фиолетовый
  secondaryLight: "#A78BFA",
  secondaryDark: "#7C3AED",

  // Neutrals
  background: "#FFFFFF",
  surface: "#F8FAFC",
  surfaceDark: "#F1F5F9",

  // Text
  text: {
    primary: "#1E293B", // Slate 800
    secondary: "#64748B", // Slate 500
    tertiary: "#94A3B8", // Slate 400
    inverse: "#FFFFFF",
  },

  // UI Elements
  border: "#E2E8F0",
  divider: "#F1F5F9",

  // Status
  error: "#EF4444",
  success: "#10B981",
  warning: "#F59E0B",
  info: "#3B82F6",

  // Post specific
  like: "#FF2B75", // Красный для лайков
  comment: "#64748B", // Серый для комментариев
  paidContent: "#F59E0B", // Оранжевый для платного контента
} as const;

// Тип для цветов (TypeScript будет проверять)
export type ColorKeys = keyof typeof colors;
