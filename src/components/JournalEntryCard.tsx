import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import type { JournalEntry } from "@/types";

type JournalEntryCardProps = {
  entry: JournalEntry;
};

const moodLabels = {
  good: "Good",
  okay: "Okay",
  hard: "Hard",
} as const;

const triggerLabels = {
  stress: "Stress",
  coffee: "Coffee",
  "after-meal": "After meal",
  boredom: "Boredom",
  social: "Social",
  other: "Other",
} as const;

const outcomeLabels = {
  passed: "Passed",
  slipped: "Slipped",
  ongoing: "Ongoing",
} as const;

const moodPhotoSeeds = {
  good: "calm-forest",
  okay: "quiet-lake",
  hard: "rain-window",
} as const;

const outcomePhotoSeeds = {
  passed: "open-window",
  slipped: "restart-path",
  ongoing: "deep-breath",
} as const;

function formatShortDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  })
    .format(new Date(year, month - 1, day))
    .replace(",", "");
}

function formatTime(isoDate: string) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(isoDate));
}

function getCardContent(entry: JournalEntry) {
  if (entry.kind === "check-in") {
    const { checkIn } = entry;
    return {
      itemId: checkIn.id,
      title: `Check-in · ${formatShortDate(checkIn.date)}`,
      details: `${moodLabels[checkIn.mood]} · Craving ${checkIn.cravingLevel}/10 · ${
        triggerLabels[checkIn.triggers[0] ?? "other"]
      }`,
      photoUrl: `https://picsum.photos/seed/${moodPhotoSeeds[checkIn.mood]}/600/400`,
    };
  }

  const { craving } = entry;
  return {
    itemId: craving.id,
    title: `Craving SOS · ${formatTime(craving.occurredAt)}`,
    details: `${craving.intensity}/10 · ${triggerLabels[craving.trigger]} · ${
      outcomeLabels[craving.outcome]
    }`,
    photoUrl: `https://picsum.photos/seed/${outcomePhotoSeeds[craving.outcome]}/600/400`,
  };
}

export default function JournalEntryCard({ entry }: JournalEntryCardProps) {
  const { itemId, title, details, photoUrl } = getCardContent(entry);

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
        source={{ uri: photoUrl }}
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
