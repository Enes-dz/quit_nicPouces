import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import {
  getEntryDetails,
  getEntryItemId,
  getEntryPhotoUrl,
  getEntryTitle,
} from "@/lib/journalEntry";
import type { JournalEntry } from "@/types";

type JournalEntryCardProps = {
  entry: JournalEntry;
};

export default function JournalEntryCard({ entry }: JournalEntryCardProps) {
  const itemId = getEntryItemId(entry);
  const title = getEntryTitle(entry);
  const details = getEntryDetails(entry);

  return (
    <Pressable
      accessibilityHint="Logs this item to the console"
      accessibilityLabel={`${title}. ${details}`}
      accessibilityRole="button"
      android_ripple={{ color: "rgba(14, 122, 104, 0.12)" }}
      onPress={() => console.log("Open", itemId)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image
        accessible={false}
        source={{ uri: getEntryPhotoUrl(entry) }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        <Text numberOfLines={1} style={styles.details}>
          {details}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E5DFD2",
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  pressed: {
    opacity: 0.65,
  },
  image: {
    backgroundColor: "#DDF1E8",
    height: 160,
    width: "100%",
  },
  body: {
    gap: 4,
    padding: 14,
  },
  title: {
    color: "#1E2A27",
    fontSize: 16,
    fontWeight: "700",
  },
  details: {
    color: "#6B7572",
    fontSize: 13,
  },
});
