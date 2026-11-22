import { useColorScheme } from "react-native";

import { Colors } from "@/constants/theme";

/**
 * Returns the colour set that matches the phone's current light/dark setting.
 * `useColorScheme` can be null before the OS preference is known, so we fall
 * back to the light theme.
 */
export function useTheme() {
  const scheme = useColorScheme();

  return Colors[scheme === "dark" ? "dark" : "light"];
}
