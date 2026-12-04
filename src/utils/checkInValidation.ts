export type CheckInFormValues = {
  mood: string;
  cravingLevel: string;
  trigger: string;
  helpedNote: string;
  addNote: boolean;
  note: string;
};

export type CheckInFormErrors = Partial<
  Record<keyof CheckInFormValues, string>
>;

export const emptyCheckInValues: CheckInFormValues = {
  mood: "",
  cravingLevel: "",
  trigger: "",
  helpedNote: "",
  addNote: false,
  note: "",
};

export function validateCheckIn(
  values: CheckInFormValues,
): CheckInFormErrors {
  const errors: CheckInFormErrors = {};

  if (!values.mood) {
    errors.mood = "Choose how you felt.";
  }

  if (!values.trigger) {
    errors.trigger = "Choose what set it off.";
  }

  const levelText = values.cravingLevel.trim().replace(",", ".");
  if (!levelText) {
    errors.cravingLevel = "Enter a craving level.";
  } else {
    const level = Number(levelText);

    if (!Number.isFinite(level)) {
      errors.cravingLevel = "Use a number from 1 to 10.";
    } else if (!Number.isInteger(level)) {
      errors.cravingLevel = "Use a whole number from 1 to 10.";
    } else if (level < 1 || level > 10) {
      errors.cravingLevel = "Use a number from 1 to 10.";
    }
  }

  if (values.helpedNote.length > 0 && !values.helpedNote.trim()) {
    errors.helpedNote = "Enter a note or leave this field blank.";
  } else if (values.helpedNote.trim().length > 120) {
    errors.helpedNote = "Keep this under 120 characters.";
  }

  if (values.addNote) {
    if (!values.note.trim()) {
      errors.note = "Add a note or turn off Add note.";
    } else if (values.note.trim().length > 300) {
      errors.note = "Keep this under 300 characters.";
    }
  }

  return errors;
}
