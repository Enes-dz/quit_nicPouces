

export type QuitGoal = "quit-now" | "quit-date" | "cut-down";

export type Mood = "good" | "okay" | "hard";

export type CravingTrigger =
  | "stress"
  | "coffee"
  | "after-meal"
  | "boredom"
  | "social"
  | "other";

export type CopingTool =
  | "walk"
  | "water"
  | "gum"
  | "breathing"
  | "friend"
  | "music"
  | "other";

export type CravingOutcome = "passed" | "slipped" | "ongoing";

export type SyncStatus = "synced" | "pending";

export type ThemePreference = "system" | "light" | "dark";


export type UserProfile = {
  id: string;
  displayName: string;
  email: string;
  memberSince: string; // ISO date, e.g. "2026-10-19"
  timezone: string; // IANA timezone, e.g. "Europe/Sarajevo"
};


export type QuitPlan = {
  id: string;
  userId: string;
  goal: QuitGoal;
  quitDate: string; // ISO date, e.g. "2026-10-19"
  baselinePouchesPerDay: number;
  pouchStrengthMg: number;
  mainReason: string;
  triggers: CravingTrigger[];
  createdAt: string; // ISO datetime
  updatedAt: string; // ISO datetime
};


export type CheckIn = {
  id: string;
  userId: string;
  date: string; // ISO date, e.g. "2026-11-15"
  createdAt: string; // ISO datetime
  updatedAt: string; // ISO datetime
  mood: Mood;
  cravingLevel: number; // 1–10
  triggers: CravingTrigger[];
  copingTools: CopingTool[];
  helpedNote?: string;
  note: string;
  syncStatus: SyncStatus;
};

/** A craving episode, created from the SOS modal or the Journal form. */
export type Craving = {
  id: string;
  userId: string;
  occurredAt: string; // ISO datetime
  intensity: number; // 1–10
  trigger: CravingTrigger;
  outcome: CravingOutcome;
  copingTool: CopingTool | null;
  durationSeconds: number | null;
  note: string;
  syncStatus: SyncStatus;
};

/** A progress milestone such as "1 week pouch-free". */
export type Milestone = {
  id: string;
  userId: string;
  title: string;
  targetDays: number;
  achievedAt: string | null; // null while the milestone is still locked
};

/** Local settings for reminders and accessibility. */
export type UserSettings = {
  userId: string;
  notificationsEnabled: boolean;
  quietHours: {
    start: string; // "22:00"
    end: string; // "07:00"
  };
  theme: ThemePreference;
  reduceMotion: boolean;
  appLockEnabled: boolean;
};

/**
 * A discriminated union for the Journal screen. Check-ins and cravings share
 * one chronological feed, while keeping their own fields.
 */
export type JournalEntry =
  | {
      kind: "check-in";
      id: string;
      occurredAt: string; // ISO datetime used for sorting
      checkIn: CheckIn;
    }
  | {
      kind: "craving";
      id: string;
      occurredAt: string; // ISO datetime used for sorting
      craving: Craving;
    };
