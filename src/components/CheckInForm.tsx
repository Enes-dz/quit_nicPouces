import { useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "expo-router/react-navigation";

import FilterChip from "@/components/FilterChip";
import FormField from "@/components/FormField";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import {
  validateCheckIn,
  type CheckInFormValues,
} from "@/utils/checkInValidation";

const moodOptions = [
  { value: "good", label: "Good" },
  { value: "okay", label: "Okay" },
  { value: "hard", label: "Hard" },
] as const;

const triggerOptions = [
  { value: "stress", label: "Stress" },
  { value: "coffee", label: "Coffee" },
  { value: "after-meal", label: "After meal" },
  { value: "boredom", label: "Boredom" },
  { value: "other", label: "Other" },
] as const;

type CheckInFormProps = {
  initialValues: CheckInFormValues;
  submitLabel: string;
  onSubmit: (values: CheckInFormValues) => Promise<void> | void;
};

export default function CheckInForm({
  initialValues,
  submitLabel,
  onSubmit,
}: CheckInFormProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();

  const [values, setValues] = useState<CheckInFormValues>(initialValues);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const savingRef = useRef(false);
  const helpedRef = useRef<TextInput>(null);
  const noteRef = useRef<TextInput>(null);
  const cravingRef = useRef<TextInput>(null);

  const errors = validateCheckIn(values);
  const visibleErrors = submitted ? errors : {};

  const setValue = <K extends keyof CheckInFormValues>(
    key: K,
    value: CheckInFormValues[K],
  ) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const setAddNote = (enabled: boolean) => {
    setValues((current) => ({
      ...current,
      addNote: enabled,
      note: enabled ? current.note : "",
    }));
  };

  const focusAfterHelped = () => {
    if (values.addNote) {
      noteRef.current?.focus();
    } else {
      cravingRef.current?.focus();
    }
  };

  const save = async () => {
    setSubmitted(true);

    if (savingRef.current || Object.keys(errors).length > 0) {
      return;
    }

    savingRef.current = true;
    setSaving(true);
    try {
      await onSubmit(values);
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
      style={[styles.flex, { backgroundColor: theme.background }]}
    >
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + Spacing.xl },
        ]}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[styles.title, { color: theme.text }]}>
          How are you doing?
        </Text>
        <Text style={[styles.intro, { color: theme.muted }]}>
          A quick check-in for today. You can edit it later.
        </Text>

        <View style={styles.group}>
          <Text style={[styles.groupLabel, { color: theme.text }]}>Mood</Text>
          <View style={styles.chips}>
            {moodOptions.map((option) => (
              <FilterChip
                key={option.value}
                label={option.label}
                onPress={() => setValue("mood", option.value)}
                selected={values.mood === option.value}
              />
            ))}
          </View>
          {visibleErrors.mood ? (
            <Text style={[styles.error, { color: theme.danger }]}>
              {visibleErrors.mood}
            </Text>
          ) : null}
        </View>

        <View style={styles.group}>
          <Text style={[styles.groupLabel, { color: theme.text }]}>
            What set it off?
          </Text>
          <View style={styles.chips}>
            {triggerOptions.map((option) => (
              <FilterChip
                key={option.value}
                label={option.label}
                onPress={() => setValue("trigger", option.value)}
                selected={values.trigger === option.value}
              />
            ))}
          </View>
          {visibleErrors.trigger ? (
            <Text style={[styles.error, { color: theme.danger }]}>
              {visibleErrors.trigger}
            </Text>
          ) : null}
        </View>

        <FormField
          autoCapitalize="sentences"
          error={visibleErrors.helpedNote}
          label="What helped?"
          maxLength={120}
          onChangeText={(text) => setValue("helpedNote", text)}
          onSubmitEditing={focusAfterHelped}
          placeholder="Walk, water, called a friend…"
          ref={helpedRef}
          returnKeyType="next"
          submitBehavior="submit"
          value={values.helpedNote}
        />

        <View
          style={[
            styles.switchRow,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <View style={styles.switchCopy}>
            <Text style={[styles.groupLabel, { color: theme.text }]}>
              Add a note
            </Text>
            <Text style={[styles.hint, { color: theme.muted }]}>
              Optional
            </Text>
          </View>
          <Switch
            accessibilityLabel="Add a note"
            ios_backgroundColor={theme.border}
            onValueChange={setAddNote}
            thumbColor={theme.onPrimary}
            trackColor={{ false: theme.border, true: theme.primary }}
            value={values.addNote}
          />
        </View>

        {values.addNote ? (
          <FormField
            autoCapitalize="sentences"
            error={visibleErrors.note}
            label="Note"
            maxLength={300}
            onChangeText={(text) => setValue("note", text)}
            onSubmitEditing={() => cravingRef.current?.focus()}
            placeholder="What do you want to remember?"
            ref={noteRef}
            returnKeyType="next"
            submitBehavior="submit"
            value={values.note}
          />
        ) : null}

        <FormField
          error={visibleErrors.cravingLevel}
          inputMode="numeric"
          keyboardType="number-pad"
          label="Craving level (1–10)"
          maxLength={2}
          onChangeText={(text) => setValue("cravingLevel", text)}
          placeholder="1–10"
          ref={cravingRef}
          value={values.cravingLevel}
        />

        <Pressable
          accessibilityRole="button"
          accessibilityState={{ busy: saving }}
          disabled={saving}
          onPress={save}
          style={({ pressed }) => [
            styles.saveButton,
            { backgroundColor: theme.primary },
            (pressed || saving) && styles.pressed,
          ]}
        >
          {saving ? (
            <ActivityIndicator color={theme.onPrimary} />
          ) : (
            <Text style={[styles.saveText, { color: theme.onPrimary }]}>
              {submitLabel}
            </Text>
          )}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    gap: Spacing.lg,
    padding: Spacing.lg,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: "700",
  },
  intro: {
    fontSize: FontSize.body,
    lineHeight: 24,
    marginTop: -Spacing.sm,
  },
  group: {
    gap: Spacing.sm,
  },
  groupLabel: {
    fontSize: FontSize.small,
    fontWeight: "600",
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  error: {
    fontSize: FontSize.small,
  },
  switchRow: {
    alignItems: "center",
    borderRadius: Radius.md,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    padding: Spacing.md,
  },
  switchCopy: {
    flex: 1,
    gap: 2,
  },
  hint: {
    fontSize: FontSize.small,
  },
  saveButton: {
    alignItems: "center",
    borderRadius: Radius.pill,
    justifyContent: "center",
    minHeight: 48,
    paddingVertical: Spacing.md,
  },
  saveText: {
    fontSize: FontSize.body,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.7,
  },
});
