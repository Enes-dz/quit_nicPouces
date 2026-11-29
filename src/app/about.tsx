import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function AboutScreen() {
  const theme = useTheme();

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      style={{ backgroundColor: theme.background }}
    >
      <View style={styles.container}>
        <Text style={[styles.eyebrow, { color: theme.primary }]}>
          ABOUT THE APP
        </Text>
        <Text style={[styles.title, { color: theme.text }]}>
          Quit NicPouches
        </Text>
        <Text style={[styles.body, { color: theme.text }]}>
          Quit NicPouches is a habit-tracking app for people who want to quit or
          cut down on snus and nicotine pouches. It offers practical support
          during cravings and keeps users motivated with personal goals, daily
          check-ins, and visible progress.
        </Text>
        <Text style={[styles.body, { color: theme.muted }]}>
          Built with Expo and TypeScript for the Cross-Platform Development
          course. Journal entries use local sample data until Supabase is added.
        </Text>

        <Link
          href="/"
          style={[styles.link, { color: theme.primary }]}
        >
          Back to my journal
        </Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    alignItems: "center",
    padding: Spacing.lg,
  },
  container: {
    maxWidth: 600,
    width: "100%",
  },
  eyebrow: {
    fontSize: FontSize.small,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: "700",
    marginTop: Spacing.sm,
  },
  body: {
    fontSize: FontSize.body,
    lineHeight: 24,
    marginTop: Spacing.md,
  },
  link: {
    fontSize: FontSize.body,
    fontWeight: "700",
    marginTop: Spacing.xl,
  },
});
