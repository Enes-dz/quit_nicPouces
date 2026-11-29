import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import { FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function LoadingState() {
  const theme = useTheme();

  return (
    <View style={styles.box}>
      <ActivityIndicator color={theme.primary} size="large" />
      <Text style={[styles.message, { color: theme.muted }]}>
        Loading your journal…
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    minHeight: 240,
    padding: Spacing.lg,
  },
  message: {
    fontSize: FontSize.body,
    marginTop: Spacing.md,
  },
});
