import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import SummaryRow from "@/components/SummaryRow";
import { FontSize, Spacing } from "@/constants/theme";
import { currentPlan, journalEntries, milestones } from "@/data/sampleData";
import { useTheme } from "@/hooks/use-theme";
import { getEntryIntensity, getEntryTitle, formatShortDate } from "@/lib/journalEntry";

export default function ProgressScreen() {
  const theme = useTheme();

  const checkIns = journalEntries.filter(
    (entry) => entry.kind === "check-in",
  ).length;
  const cravings = journalEntries.filter(
    (entry) => entry.kind === "craving",
  ).length;
  const passed = journalEntries.filter(
    (entry) => entry.kind === "craving" && entry.craving.outcome === "passed",
  ).length;
  const strongest = journalEntries.reduce(
    (highest, entry) => Math.max(highest, getEntryIntensity(entry)),
    0,
  );
  const latest = journalEntries[0];
  const nextMilestone = milestones.find(
    (milestone) => milestone.achievedAt === null,
  );

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      style={{ backgroundColor: theme.background }}
    >
      <View style={styles.container}>
        <Text style={[styles.eyebrow, { color: theme.primary }]}>
          YOUR JOURNAL AT A GLANCE
        </Text>
        <Text style={[styles.title, { color: theme.text }]}>
          Progress, not perfection.
        </Text>
        <Text style={[styles.body, { color: theme.muted }]}>
          Quit date: {formatShortDate(currentPlan.quitDate)}. The numbers below
          come from your journal entries.
        </Text>

        <View style={styles.summary}>
          <SummaryRow
            items={[
              { value: checkIns, label: "check-ins" },
              { value: cravings, label: "cravings" },
              { value: passed, label: "passed" },
            ]}
          />
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.cardLabel, { color: theme.muted }]}>
            STRONGEST CRAVING
          </Text>
          <Text style={[styles.cardValue, { color: theme.text }]}>
            {strongest} / 10
          </Text>
          <Text style={[styles.cardBody, { color: theme.muted }]}>
            The highest intensity you have logged so far.
          </Text>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.cardLabel, { color: theme.muted }]}>
            NEXT MILESTONE
          </Text>
          <Text style={[styles.cardValue, { color: theme.text }]}>
            {nextMilestone ? nextMilestone.title : "All milestones reached"}
          </Text>
          <Text style={[styles.cardBody, { color: theme.muted }]}>
            Small steps add up. Keep the next helpful action visible.
          </Text>
        </View>

        {latest ? (
          <View style={styles.latest}>
            <Text style={[styles.cardLabel, { color: theme.muted }]}>
              LATEST ENTRY
            </Text>
            <Text style={[styles.latestTitle, { color: theme.text }]}>
              {getEntryTitle(latest)}
            </Text>
            <Link
              href={{
                pathname: "/journal/[id]",
                params: { id: latest.id },
              }}
              style={[styles.link, { color: theme.primary }]}
            >
              Open latest entry
            </Link>
          </View>
        ) : null}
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
    fontSize: FontSize.title,
    fontWeight: "700",
    marginTop: Spacing.sm,
  },
  body: {
    fontSize: FontSize.body,
    lineHeight: 24,
    marginTop: Spacing.sm,
  },
  summary: {
    marginTop: Spacing.lg,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    marginTop: Spacing.md,
    padding: Spacing.md,
  },
  cardLabel: {
    fontSize: FontSize.small,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  cardValue: {
    fontSize: FontSize.title,
    fontWeight: "700",
    marginTop: Spacing.xs,
  },
  cardBody: {
    fontSize: FontSize.body,
    lineHeight: 22,
    marginTop: Spacing.xs,
  },
  latest: {
    marginTop: Spacing.xl,
  },
  latestTitle: {
    fontSize: FontSize.subtitle,
    fontWeight: "600",
    marginTop: Spacing.xs,
  },
  link: {
    fontSize: FontSize.body,
    fontWeight: "700",
    marginTop: Spacing.sm,
  },
});
