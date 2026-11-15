import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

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
};

type DetailRow = {
  label: string;
  value: string;
};

export default function JournalEntryDetails({
  entry,
}: JournalEntryDetailsProps) {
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
        label: "What helped",
        value: checkIn.copingTools
          .map((tool) => copingToolLabels[tool])
          .join(", "),
      });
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
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      <Image
        accessible={false}
        source={{ uri: getEntryPhotoUrl(entry, 1200, 800) }}
        style={styles.photo}
        resizeMode="cover"
      />

      <View style={styles.body}>
        <Text style={styles.eyebrow}>
          {entry.kind === "check-in" ? "CHECK-IN" : "CRAVING SOS"}
        </Text>
        <Text style={styles.title}>{getEntryTitle(entry)}</Text>
        <Text style={styles.loggedAt}>{loggedAt}</Text>

        <View style={styles.rows}>
          {rows.map((row, index) => (
            <View
              key={row.label}
              style={[styles.row, index === rows.length - 1 && styles.lastRow]}
            >
              <Text style={styles.label}>{row.label}</Text>
              <Text style={styles.value}>{row.value}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 40,
  },
  photo: {
    backgroundColor: "#DDF1E8",
    height: 260,
    width: "100%",
  },
  body: {
    padding: 20,
  },
  eyebrow: {
    color: "#0E7A68",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  title: {
    color: "#1E2A27",
    fontSize: 26,
    fontWeight: "700",
  },
  loggedAt: {
    color: "#6B7572",
    fontSize: 14,
    marginTop: 6,
  },
  rows: {
    borderColor: "#E5DFD2",
    borderTopWidth: 1,
    marginTop: 24,
  },
  row: {
    borderBottomColor: "#E5DFD2",
    borderBottomWidth: 1,
    gap: 5,
    paddingVertical: 14,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  label: {
    color: "#6B7572",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  value: {
    color: "#1E2A27",
    fontSize: 15,
    lineHeight: 22,
  },
});
