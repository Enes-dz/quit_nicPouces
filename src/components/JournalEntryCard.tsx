import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import {
  getEntryBadge,
  getEntryDetails,
  getEntryItemId,
  getEntryPhotoUrl,
  getEntryTitle,
} from "@/lib/journalEntry";
import type { JournalEntry } from "@/types";

type JournalEntryCardProps = {
  entry: JournalEntry;
  onPress?: () => void;
  onLongPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export default function JournalEntryCard({
  entry,
  onPress,
  onLongPress,
  style,
}: JournalEntryCardProps) {
  const theme = useTheme();
  const itemId = getEntryItemId(entry);
  const title = getEntryTitle(entry);
  const details = getEntryDetails(entry);
  const badge = getEntryBadge(entry);
  const accessibilityHint = [
    onPress ? "Opens the entry." : "Logs this item.",
    onLongPress ? "Long press to delete." : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Pressable
      accessibilityHint={accessibilityHint}
      accessibilityLabel={`${title}. ${details}`}
      accessibilityRole="button"
      android_ripple={{ color: theme.border }}
      delayLongPress={450}
      onLongPress={onLongPress}
      onPress={onPress ?? (() => console.log("Open", itemId))}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.border },
        pressed && styles.pressed,
        style,
      ]}
    >
      <View style={styles.photoWrap}>
        <Image
          accessible={false}
          source={{ uri: getEntryPhotoUrl(entry) }}
          style={[styles.photo, { backgroundColor: theme.primarySoft }]}
          resizeMode="cover"
        />
        <View style={[styles.badge, { backgroundColor: theme.primary }]}>
          <Text style={[styles.badgeText, { color: theme.onPrimary }]}>
            {badge}
          </Text>
        </View>
      </View>
      <View style={styles.body}>
        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
        <Text
          numberOfLines={1}
          style={[styles.details, { color: theme.muted }]}
        >
          {details}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.lg,
    borderWidth: 1,
    overflow: "hidden",
  },
  pressed: {
    opacity: 0.65,
  },
  photoWrap: {
    position: "relative",
    width: "100%",
  },
  photo: {
    aspectRatio: 16 / 9,
    width: "100%",
  },
  badge: {
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    position: "absolute",
    right: Spacing.sm,
    top: Spacing.sm,
  },
  badgeText: {
    fontSize: FontSize.small,
    fontWeight: "700",
  },
  body: {
    gap: Spacing.xs,
    padding: Spacing.md,
  },
  title: {
    fontSize: FontSize.body,
    fontWeight: "700",
  },
  details: {
    fontSize: FontSize.small,
  },
});
