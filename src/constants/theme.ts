/**
 * Quit NicPouches visual theme.
 *
 * The app should feel calm and warm, like a paper notebook rather than a
 * clinical dashboard. Colours are named by the role they play in the UI.
 */

export const Colors = {
  light: {
    text: "#1E2A27",
    muted: "#6B7572",
    background: "#FBF8F1",
    card: "#FFFFFF",
    border: "#E5DFD2",
    primary: "#0E7A68",
    onPrimary: "#FFFFFF",
    primarySoft: "#DDF1E8",
    danger: "#D3604E",
    onDanger: "#FFFFFF",
    warning: "#D9A441",
    success: "#0E7A68",
    overlay: "rgba(30, 42, 39, 0.45)",
  },
  dark: {
    text: "#F4F0E6",
    muted: "#A6B0AA",
    background: "#0F1714",
    card: "#18231F",
    border: "#2C3A34",
    primary: "#8FE0C8",
    onPrimary: "#07231D",
    primarySoft: "#1C3A32",
    danger: "#F08A78",
    onDanger: "#1A0B08",
    warning: "#E8C06D",
    success: "#8FE0C8",
    overlay: "rgba(0, 0, 0, 0.65)",
  },
} as const;

export type Theme = (typeof Colors)["light"];
export type ThemeMode = keyof typeof Colors;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const FontSize = {
  small: 13,
  body: 16,
  subtitle: 18,
  title: 22,
  hero: 30,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;
