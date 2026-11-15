import { ScrollView, StyleSheet, Text } from "react-native";

import JournalEntryCard from "@/components/JournalEntryCard";
import { journalEntries } from "@/data/sampleData";

export default function JournalScreen() {
  return (
    <ScrollView
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.count}>{journalEntries.length} entries</Text>
      {journalEntries.map((entry) => (
        <JournalEntryCard key={entry.id} entry={entry} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 12,
    padding: 16,
    paddingBottom: 32,
  },
  count: {
    color: "#6B7572",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 2,
  },
});
