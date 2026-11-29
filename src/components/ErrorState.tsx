import { Pressable, StyleSheet, Text, View } from "react-native";

import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

type ErrorStateProps = {
  onRetry: () => void;
};

export default function ErrorState({ onRetry }: ErrorStateProps) {
  const theme = useTheme();

  return (
    <View style={styles.box}>
      <Text style={[styles.title, { color: theme.text }]}>
        Could not load your journal.
      </Text>
      <Text style={[styles.message, { color: theme.muted }]}>
        Check your connection, then try again.
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={onRetry}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: theme.primary },
          pressed && styles.pressed,
        ]}
      >
        <Text style={[styles.buttonText, { color: theme.onPrimary }]}>
          Try again
        </Text>
      </Pressable>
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
  title: {
    fontSize: FontSize.title,
    fontWeight: "700",
    textAlign: "center",
  },
  message: {
    fontSize: FontSize.body,
    lineHeight: 22,
    marginTop: Spacing.xs,
    textAlign: "center",
  },
  button: {
    borderRadius: Radius.pill,
    marginTop: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  buttonText: {
    fontSize: FontSize.body,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.7,
  },
});
