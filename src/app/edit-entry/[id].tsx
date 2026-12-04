import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import CheckInForm from "@/components/CheckInForm";
import EmptyState from "@/components/EmptyState";
import { FontSize, Spacing } from "@/constants/theme";
import { getJournalEntry, updateJournalEntry } from "@/data/api";
import { useTheme } from "@/hooks/use-theme";
import {
  checkInToFormValues,
  formValuesToCheckIn,
} from "@/lib/checkInForm";
import type { CheckInFormValues } from "@/utils/checkInValidation";

export default function EditEntryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const router = useRouter();
  const entry = id ? getJournalEntry(id) : undefined;

  const close = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  const save = async (values: CheckInFormValues) => {
    if (!entry || entry.kind !== "check-in") {
      return;
    }

    await updateJournalEntry(
      entry.id,
      formValuesToCheckIn(values, entry.checkIn),
    );
    close();
  };

  const headerOptions = {
    headerLeft: () => (
      <Pressable accessibilityRole="button" onPress={close}>
        <Text style={[styles.headerAction, { color: theme.primary }]}>
          Cancel
        </Text>
      </Pressable>
    ),
    headerRight: () => (
      <Pressable accessibilityRole="button" onPress={close}>
        <Text style={[styles.headerAction, { color: theme.primary }]}>
          Done
        </Text>
      </Pressable>
    ),
  };

  if (!entry || entry.kind !== "check-in") {
    return (
      <>
        <Stack.Screen options={headerOptions} />
        <View style={[styles.missing, { backgroundColor: theme.background }]}>
          <EmptyState
            title="Entry not found"
            message={
              entry?.kind === "craving"
                ? "Only check-ins can be edited for now."
                : "This check-in could not be found."
            }
          />
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={headerOptions} />
      <CheckInForm
        initialValues={checkInToFormValues(entry.checkIn)}
        onSubmit={save}
        submitLabel="Save changes"
      />
    </>
  );
}

const styles = StyleSheet.create({
  missing: {
    flex: 1,
    padding: Spacing.lg,
  },
  headerAction: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
});
