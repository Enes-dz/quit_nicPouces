import type { CheckIn, CravingTrigger, Mood } from "@/types";
import type { CheckInFormValues } from "@/utils/checkInValidation";

import { currentUser } from "@/data/sampleData";

function getLocalDate() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function checkInToFormValues(checkIn: CheckIn): CheckInFormValues {
  return {
    mood: checkIn.mood,
    cravingLevel: String(checkIn.cravingLevel),
    trigger: checkIn.triggers[0] ?? "",
    helpedNote: checkIn.helpedNote ?? "",
    addNote: checkIn.note.trim().length > 0,
    note: checkIn.note,
  };
}

export function formValuesToCheckIn(
  values: CheckInFormValues,
  existing?: CheckIn,
): Omit<CheckIn, "id"> {
  const now = new Date().toISOString();

  return {
    userId: existing?.userId ?? currentUser.id,
    date: existing?.date ?? getLocalDate(),
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
    mood: values.mood as Mood,
    cravingLevel: Number(values.cravingLevel.trim().replace(",", ".")),
    triggers: values.trigger
      ? [values.trigger as CravingTrigger]
      : (existing?.triggers ?? []),
    copingTools: existing?.copingTools ?? [],
    helpedNote: values.helpedNote.trim() || undefined,
    note: values.addNote ? values.note.trim() : "",
    syncStatus: "pending",
  };
}
