import type { ReactNode } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import {
  copingToolLabels,
  formatDateTime,
  formatDuration,
  getEntryPhotoUrl,
  getEntryTitle,
  moodLabels,
  outcomeLabels,
  syncStatusLabels,
  triggerLabels,
} from "@/lib/journalEntry";
import type { JournalEntry } from "@/types";

type JournalEntryDetailsProps = {
  entry: JournalEntry;
  footer?: ReactNode;
};

type DetailRow = {
  label: string;
  value: string;
};

export default function JournalEntryDetails({
  entry,
  footer,
}: JournalEntryDetailsProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const rows: DetailRow[] = [];

  if (entry.kind === "check-in") {
    const { checkIn } = entry;

    rows.push(
      { label: "Mood", value: moodLabels[checkIn.mood] },
      { label: "Craving level", value: `${checkIn.cravingLevel} / 10` },
    );

    if (checkIn.triggers.length > 0) {
      rows.push({
        label: "Triggers",
        value: checkIn.triggers.map((trigger) => triggerLabels[trigger]).join(", "),
      });
    }

    if (checkIn.copingTools.length > 0) {
      rows.push({
        label: "Coping tools",
        value: checkIn.copingTools
          .map((tool) => copingToolLabels[tool])
          .join(", "),
      });
    }

    if (checkIn.helpedNote?.trim()) {
      rows.push({ label: "What helped", value: checkIn.helpedNote });
    }

    if (checkIn.note.trim()) {
      rows.push({ label: "Note", value: checkIn.note });
    }

    rows.push({
      label: "Status",
      value: syncStatusLabels[checkIn.syncStatus],
    });

    if (checkIn.updatedAt !== checkIn.createdAt) {
      rows.push({
        label: "Last edited",
        value: formatDateTime(checkIn.updatedAt),
      });
    }
  } else {
    const { craving } = entry;

    rows.push(
      { label: "Intensity", value: `${craving.intensity} / 10` },
      { label: "Trigger", value: triggerLabels[craving.trigger] },
      { label: "Outcome", value: outcomeLabels[craving.outcome] },
    );

    if (craving.copingTool) {
      rows.push({
        label: "What helped",
        value: copingToolLabels[craving.copingTool],
      });
    }

    if (craving.durationSeconds !== null) {
      rows.push({
        label: "Duration",
        value: formatDuration(craving.durationSeconds),
      });
    }

    if (craving.note.trim()) {
      rows.push({ label: "Note", value: craving.note });
    }

    rows.push({
      label: "Status",
      value: syncStatusLabels[craving.syncStatus],
    });
  }

  const loggedAt =
    entry.kind === "check-in"
      ? formatDateTime(entry.checkIn.createdAt)
      : formatDateTime(entry.craving.occurredAt);

  return (
    <ScrollView
      contentContainerStyle={[
        styles.scrollContent,
        { paddingBottom: insets.bottom + Spacing.xl },
      ]}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      style={{ backgroundColor: theme.background }}
    >
      <View style={styles.container}>
        <Image
          accessible={false}
          source={{ uri: getEntryPhotoUrl(entry, 1200, 800) }}
          style={[styles.photo, { backgroundColor: theme.primarySoft }]}
          resizeMode="cover"
        />

        <View style={styles.body}>
          <Text style={[styles.eyebrow, { color: theme.primary }]}>
            {entry.kind === "check-in" ? "CHECK-IN" : "CRAVING SOS"}
          </Text>
          <Text style={[styles.title, { color: theme.text }]}>
            {getEntryTitle(entry)}
          </Text>
          <Text style={[styles.loggedAt, { color: theme.muted }]}>
            {loggedAt}
          </Text>

          <View style={[styles.rows, { borderTopColor: theme.border }]}>
            {rows.map((row, index) => (
              <View
                key={row.label}
                style={[
                  styles.row,
                  { borderBottomColor: theme.border },
                  index === rows.length - 1 && styles.lastRow,
                ]}
              >
                <Text style={[styles.label, { color: theme.muted }]}>
                  {row.label}
                </Text>
                <Text style={[styles.value, { color: theme.text }]}>
                  {row.value}
                </Text>
              </View>
            ))}
          </View>

          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    alignItems: "center",
  },
  container: {
    alignSelf: "center",
    maxWidth: 600,
    width: "100%",
  },
  photo: {
    aspectRatio: 16 / 9,
    width: "100%",
  },
  body: {
    padding: Spacing.lg,
  },
  eyebrow: {
    fontSize: FontSize.small,
    fontWeight: "700",
    letterSpacing: 1.2,
    marginBottom: Spacing.xs,
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: "700",
    lineHeight: FontSize.hero + 6,
  },
  loggedAt: {
    fontSize: FontSize.small,
    marginTop: Spacing.xs,
  },
  rows: {
    borderTopWidth: 1,
    marginTop: Spacing.lg,
  },
  row: {
    borderBottomWidth: 1,
    flexDirection: "row",
    gap: Spacing.md,
    justifyContent: "space-between",
    paddingVertical: Spacing.md,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  label: {
    flexShrink: 0,
    fontSize: FontSize.small,
    fontWeight: "700",
    letterSpacing: 0.6,
    paddingTop: 2,
    textTransform: "uppercase",
  },
  value: {
    flex: 1,
    flexShrink: 1,
    fontSize: FontSize.body,
    lineHeight: 22,
    textAlign: "right",
  },
  footer: {
    marginTop: Spacing.lg,
  },
});
