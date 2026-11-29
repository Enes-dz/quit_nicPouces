import { useTheme } from "@/hooks/use-theme";

export function useHeaderOptions() {
  const theme = useTheme();

  return {
    contentStyle: { backgroundColor: theme.background },
    headerShadowVisible: false,
    headerStyle: { backgroundColor: theme.background },
    headerTintColor: theme.text,
  } as const;
}
