export const colors = {
  background: "#0B0B12",
  surface: "#151520",
  elevated: "#202033",
  primary: "#8B5CF6",
  accent: "#C4B5FD",
  success: "#34D399",
  text: "#F7F6FC",
  muted: "#A4A1B5",
  border: "#302E40",
  danger: "#FB7185",
  warning: "#FBBF24",
} as const;

export type AppColor = keyof typeof colors;
