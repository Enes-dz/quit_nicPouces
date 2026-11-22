import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import JournalEntryCard from "@/components/JournalEntryCard";
import SummaryRow from "@/components/SummaryRow";
import { FontSize, Spacing } from "@/constants/theme";
import { journalEntries } from "@/data/sampleData";
import { useTheme } from "@/hooks/use-theme";

export default function JournalScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth = Math.max(
    0,
    Math.floor(
      (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns,
    ),
  );

  const summary = journalEntries.reduce(
    (totals, entry) => {
      if (entry.kind === "check-in") {
        totals.checkIns += 1;
      } else {
        totals.cravings += 1;
        if (entry.craving.outcome === "passed") {
          totals.passed += 1;
        }
      }
      return totals;
    },
    { checkIns: 0, cravings: 0, passed: 0 },
  );

  return (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        { paddingBottom: insets.bottom + Spacing.xl },
      ]}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      style={[styles.screen, { backgroundColor: theme.background }]}
    >
      <Text style={[styles.count, { color: theme.muted }]}>
        {journalEntries.length} entries
      </Text>

      <SummaryRow
        items={[
          { value: summary.checkIns, label: "check-ins" },
          { value: summary.cravings, label: "cravings" },
          { value: summary.passed, label: "passed" },
        ]}
      />

      <View style={styles.grid}>
        {journalEntries.map((entry) => (
          <JournalEntryCard
            key={entry.id}
            entry={entry}
            style={{ width: cardWidth }}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    gap: Spacing.md,
    padding: Spacing.md,
  },
  count: {
    fontSize: FontSize.small,
    fontWeight: "600",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
});
