import {
  Link,
  Stack,
  useFocusEffect,
  useLocalSearchParams,
  useRouter,
} from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import EmptyState from "@/components/EmptyState";
import JournalEntryDetails from "@/components/JournalEntryDetails";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { getJournalEntry } from "@/data/api";
import { useTheme } from "@/hooks/use-theme";
import { getEntryTitle } from "@/lib/journalEntry";
import type { JournalEntry } from "@/types";

function BackToListButton() {
  const theme = useTheme();
  const router = useRouter();

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  return (
    <Pressable
      accessibilityRole="button"
      onPress={goBack}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: theme.primary },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.buttonText, { color: theme.onPrimary }]}>
        Back to the list
      </Text>
    </Pressable>
  );
}

function MissingEntry({ id }: { id?: string }) {
  const theme = useTheme();

  return (
    <>
      <Stack.Screen options={{ title: "Entry not found" }} />
      <View style={[styles.missing, { backgroundColor: theme.background }]}>
        <EmptyState
          title="Entry not found"
          message={
            id
              ? `No journal entry matches “${id}”. It may have been deleted.`
              : "This journal entry could not be found."
          }
        />
        <BackToListButton />
      </View>
    </>
  );
}

export default function JournalEntryDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const [entry, setEntry] = useState<JournalEntry | undefined>(() =>
    id ? getJournalEntry(id) : undefined,
  );

  useFocusEffect(
    useCallback(() => {
      setEntry(id ? getJournalEntry(id) : undefined);
    }, [id]),
  );

  if (!entry) {
    return <MissingEntry id={id} />;
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: getEntryTitle(entry),
          headerRight:
            entry.kind === "check-in"
              ? () => (
                  <Link
                    href={{
                      pathname: "/edit-entry/[id]",
                      params: { id: entry.id },
                    }}
                    style={[styles.headerLink, { color: theme.primary }]}
                  >
                    Edit
                  </Link>
                )
              : undefined,
        }}
      />
      <JournalEntryDetails entry={entry} footer={<BackToListButton />} />
    </>
  );
}

const styles = StyleSheet.create({
  missing: {
    flex: 1,
    padding: Spacing.lg,
  },
  button: {
    alignItems: "center",
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  buttonText: {
    fontSize: FontSize.body,
    fontWeight: "700",
  },
  headerLink: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.7,
  },
});
