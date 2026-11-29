import { Link, Stack } from "expo-router";
import { StyleSheet, View } from "react-native";

import { FontSize, Spacing } from "@/constants/theme";
import { useHeaderOptions } from "@/hooks/use-header-options";
import { useTheme } from "@/hooks/use-theme";

export const unstable_settings = {
  initialRouteName: "index",
} as const;

export default function JournalStackLayout() {
  const headerOptions = useHeaderOptions();
  const theme = useTheme();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: "My journal",
          headerRight: () => (
            <View style={styles.headerActions}>
              <Link
                href="/about"
                style={[
                  styles.headerLink,
                  { color: theme.muted },
                ]}
              >
                About
              </Link>
              <Link
                href="/new-entry"
                style={[
                  styles.headerLink,
                  { color: theme.primary },
                ]}
              >
                Add
              </Link>
            </View>
          ),
        }}
      />
      <Stack.Screen name="journal/[id]" options={{ title: "" }} />
    </Stack>
  );
}

const styles = StyleSheet.create({
  headerActions: {
    alignItems: "center",
    flexDirection: "row",
    gap: Spacing.md,
  },
  headerLink: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
});
