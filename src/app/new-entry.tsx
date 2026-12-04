import { Stack, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";

import CheckInForm from "@/components/CheckInForm";
import { FontSize } from "@/constants/theme";
import { saveJournalEntry } from "@/data/api";
import { useTheme } from "@/hooks/use-theme";
import { formValuesToCheckIn } from "@/lib/checkInForm";
import {
  emptyCheckInValues,
  type CheckInFormValues,
} from "@/utils/checkInValidation";

export default function NewEntryScreen() {
  const theme = useTheme();
  const router = useRouter();

  const close = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  const save = async (values: CheckInFormValues) => {
    await saveJournalEntry(formValuesToCheckIn(values));
    close();
  };

  return (
    <>
      <Stack.Screen
        options={{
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
        }}
      />
      <CheckInForm
        initialValues={emptyCheckInValues}
        onSubmit={save}
        submitLabel="Save entry"
      />
    </>
  );
}

const styles = StyleSheet.create({
  headerAction: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
});
