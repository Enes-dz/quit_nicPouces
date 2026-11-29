import type {
  CopingTool,
  CravingOutcome,
  CravingTrigger,
  JournalEntry,
  Mood,
  SyncStatus,
} from "@/types";

export const moodLabels: Record<Mood, string> = {
  good: "Good",
  okay: "Okay",
  hard: "Hard",
};

export const triggerLabels: Record<CravingTrigger, string> = {
  stress: "Stress",
  coffee: "Coffee",
  "after-meal": "After meal",
  boredom: "Boredom",
  social: "Social",
  other: "Other",
};

export const copingToolLabels: Record<CopingTool, string> = {
  walk: "Walk",
  water: "Water",
  gum: "Gum",
  breathing: "Breathing",
  friend: "Friend",
  music: "Music",
  other: "Other",
};

export const outcomeLabels: Record<CravingOutcome, string> = {
  passed: "Passed",
  slipped: "Slipped",
  ongoing: "Ongoing",
};

export const syncStatusLabels: Record<SyncStatus, string> = {
  synced: "Synced",
  pending: "Pending sync",
};

const moodPhotoSeeds: Record<Mood, string> = {
  good: "calm-forest",
  okay: "quiet-lake",
  hard: "rain-window",
};

const outcomePhotoSeeds: Record<CravingOutcome, string> = {
  passed: "open-window",
  slipped: "restart-path",
  ongoing: "deep-breath",
};

export function formatShortDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  })
    .format(new Date(year, month - 1, day))
    .replace(",", "");
}

export function formatTime(isoDate: string) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(isoDate));
}

export function formatDateTime(isoDate: string) {
  const date = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(isoDate));

  return `${date} · ${formatTime(isoDate)}`;
}

export function formatDuration(seconds: number) {
  if (seconds < 60) {
    return `${seconds} sec`;
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return remainingSeconds === 0
    ? `${minutes} min`
    : `${minutes} min ${remainingSeconds} sec`;
}

export function getEntryItemId(entry: JournalEntry) {
  return entry.kind === "check-in" ? entry.checkIn.id : entry.craving.id;
}

export function getEntryTitle(entry: JournalEntry) {
  return entry.kind === "check-in"
    ? `Check-in · ${formatShortDate(entry.checkIn.date)}`
    : `Craving SOS · ${formatTime(entry.craving.occurredAt)}`;
}

export function getEntryDetails(entry: JournalEntry) {
  if (entry.kind === "check-in") {
    const { checkIn } = entry;
    return `${moodLabels[checkIn.mood]} · Craving ${checkIn.cravingLevel}/10 · ${
      triggerLabels[checkIn.triggers[0] ?? "other"]
    }`;
  }

  const { craving } = entry;
  return `${craving.intensity}/10 · ${triggerLabels[craving.trigger]} · ${
    outcomeLabels[craving.outcome]
  }`;
}

/** Short status label shown over the photo, e.g. "Good" or "Passed". */
export function getEntryBadge(entry: JournalEntry) {
  return entry.kind === "check-in"
    ? moodLabels[entry.checkIn.mood]
    : outcomeLabels[entry.craving.outcome];
}

/** Craving intensity, normalised across both entry kinds for sorting. */
export function getEntryIntensity(entry: JournalEntry) {
  return entry.kind === "check-in"
    ? entry.checkIn.cravingLevel
    : entry.craving.intensity;
}

export function getEntryPhotoUrl(
  entry: JournalEntry,
  width = 600,
  height = 400,
) {
  const seed =
    entry.kind === "check-in"
      ? moodPhotoSeeds[entry.checkIn.mood]
      : outcomePhotoSeeds[entry.craving.outcome];

  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}
