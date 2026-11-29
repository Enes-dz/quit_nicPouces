import { Stack, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function NewEntryScreen() {
  const theme = useTheme();
  const router = useRouter();

  const close = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Pressable accessibilityRole="button" onPress={close}>
              <Text style={[styles.headerAction, { color: theme.primary }]}>
                Cancel
              </Text>
            </Pressable>
          ),
          headerRight: () => (
            <Pressable accessibilityRole="button" onPress={close}>
              <Text style={[styles.headerAction, { color: theme.primary }]}>
                Done
              </Text>
            </Pressable>
          ),
        }}
      />
      <View style={[styles.screen, { backgroundColor: theme.background }]}>
        <Text style={[styles.title, { color: theme.text }]}>
          New journal entry
        </Text>
        <Text style={[styles.body, { color: theme.muted }]}>
          This modal will hold the create/edit check-in form in Week 9. For now,
          Cancel, Done, or swiping down returns to the Journal.
        </Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: Spacing.lg,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: "700",
  },
  body: {
    fontSize: FontSize.body,
    lineHeight: 24,
    marginTop: Spacing.sm,
  },
  headerAction: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
});
