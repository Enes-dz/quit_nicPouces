import type {
  CheckIn,
  Craving,
  JournalEntry,
  Milestone,
  QuitPlan,
  UserProfile,
  UserSettings,
} from "@/types";



export const currentUser: UserProfile = {
  id: "user-alex",
  displayName: "Alex",
  email: "alex@example.com",
  memberSince: "2026-10-19",
  timezone: "Europe/Sarajevo",
};

export const currentPlan: QuitPlan = {
  id: "plan-alex-1",
  userId: currentUser.id,
  goal: "quit-date",
  quitDate: "2026-10-19",
  baselinePouchesPerDay: 8,
  pouchStrengthMg: 6,
  mainReason: "Breathe easier on the pitch and stop planning my day around pouches.",
  triggers: ["stress", "coffee", "after-meal"],
  createdAt: "2026-10-18T18:30:00+02:00",
  updatedAt: "2026-11-15T09:15:00+01:00",
};

export const currentSettings: UserSettings = {
  userId: currentUser.id,
  notificationsEnabled: true,
  quietHours: {
    start: "22:00",
    end: "07:00",
  },
  theme: "system",
  reduceMotion: false,
  appLockEnabled: true,
};

export const checkIns: CheckIn[] = [
  {
    id: "checkin-001",
    userId: currentUser.id,
    date: "2026-11-15",
    createdAt: "2026-11-15T09:12:00+01:00",
    updatedAt: "2026-11-15T09:12:00+01:00",
    mood: "okay",
    cravingLevel: 4,
    triggers: ["stress", "coffee"],
    copingTools: ["walk", "breathing"],
    note: "Busy morning. Walked to the bakery instead of reaching for a pouch.",
    syncStatus: "pending",
  },
  {
    id: "checkin-002",
    userId: currentUser.id,
    date: "2026-11-14",
    createdAt: "2026-11-14T20:30:00+01:00",
    updatedAt: "2026-11-14T20:30:00+01:00",
    mood: "good",
    cravingLevel: 2,
    triggers: ["after-meal"],
    copingTools: ["water"],
    note: "Dinner finished and I didn't miss it. Water helped.",
    syncStatus: "synced",
  },
  {
    id: "checkin-003",
    userId: currentUser.id,
    date: "2026-11-13",
    createdAt: "2026-11-13T18:10:00+01:00",
    updatedAt: "2026-11-13T18:10:00+01:00",
    mood: "hard",
    cravingLevel: 8,
    triggers: ["stress"],
    copingTools: ["breathing", "friend"],
    note: "Tough call with the project. Called Amina and the urge passed.",
    syncStatus: "synced",
  },
  {
    id: "checkin-004",
    userId: currentUser.id,
    date: "2026-11-12",
    createdAt: "2026-11-12T12:40:00+01:00",
    updatedAt: "2026-11-12T12:40:00+01:00",
    mood: "okay",
    cravingLevel: 5,
    triggers: ["after-meal", "boredom"],
    copingTools: ["walk"],
    note: "Lunch break walk around the block. Came back with a clear head.",
    syncStatus: "synced",
  },
  {
    id: "checkin-005",
    userId: currentUser.id,
    date: "2026-11-11",
    createdAt: "2026-11-11T08:05:00+01:00",
    updatedAt: "2026-11-11T08:05:00+01:00",
    mood: "good",
    cravingLevel: 1,
    triggers: ["coffee"],
    copingTools: ["water"],
    note: "First coffee without a pouch. Small win.",
    syncStatus: "synced",
  },
  {
    id: "checkin-006",
    userId: currentUser.id,
    date: "2026-11-09",
    createdAt: "2026-11-09T21:15:00+01:00",
    updatedAt: "2026-11-09T21:15:00+01:00",
    mood: "okay",
    cravingLevel: 6,
    triggers: ["boredom"],
    copingTools: ["music"],
    note: "Evening scroll turned into a craving. Put on a playlist and it faded.",
    syncStatus: "synced",
  },
];

export const cravings: Craving[] = [
  {
    id: "craving-001",
    userId: currentUser.id,
    occurredAt: "2026-11-15T15:04:00+01:00",
    intensity: 7,
    trigger: "stress",
    outcome: "passed",
    copingTool: "breathing",
    durationSeconds: 180,
    note: "Deadline pressure. Three minutes of breathing took the edge off.",
    syncStatus: "pending",
  },
  {
    id: "craving-002",
    userId: currentUser.id,
    occurredAt: "2026-11-14T21:10:00+01:00",
    intensity: 5,
    trigger: "after-meal",
    outcome: "passed",
    copingTool: "walk",
    durationSeconds: 240,
    note: "After dinner. A short walk was enough.",
    syncStatus: "synced",
  },
  {
    id: "craving-003",
    userId: currentUser.id,
    occurredAt: "2026-11-13T10:20:00+01:00",
    intensity: 9,
    trigger: "stress",
    outcome: "slipped",
    copingTool: null,
    durationSeconds: 90,
    note: "A hard morning. I logged it, reset the streak, and kept the day.",
    syncStatus: "synced",
  },
  {
    id: "craving-004",
    userId: currentUser.id,
    occurredAt: "2026-11-12T16:45:00+01:00",
    intensity: 6,
    trigger: "boredom",
    outcome: "passed",
    copingTool: "music",
    durationSeconds: 180,
    note: "Between lectures. Music and a coffee worked.",
    syncStatus: "synced",
  },
  {
    id: "craving-005",
    userId: currentUser.id,
    occurredAt: "2026-11-10T08:30:00+01:00",
    intensity: 4,
    trigger: "coffee",
    outcome: "passed",
    copingTool: "water",
    durationSeconds: 120,
    note: "Morning coffee trigger. Swapped it for a glass of water.",
    syncStatus: "synced",
  },
];

export const milestones: Milestone[] = [
  {
    id: "milestone-1-day",
    userId: currentUser.id,
    title: "1 day pouch-free",
    targetDays: 1,
    achievedAt: "2026-10-20T09:00:00+02:00",
  },
  {
    id: "milestone-3-days",
    userId: currentUser.id,
    title: "3 days pouch-free",
    targetDays: 3,
    achievedAt: "2026-10-22T09:00:00+02:00",
  },
  {
    id: "milestone-1-week",
    userId: currentUser.id,
    title: "1 week pouch-free",
    targetDays: 7,
    achievedAt: "2026-10-26T09:00:00+01:00",
  },
  {
    id: "milestone-2-weeks",
    userId: currentUser.id,
    title: "2 weeks pouch-free",
    targetDays: 14,
    achievedAt: "2026-11-02T09:00:00+01:00",
  },
  {
    id: "milestone-1-month",
    userId: currentUser.id,
    title: "1 month pouch-free",
    targetDays: 30,
    achievedAt: null,
  },
];


export const journalEntries: JournalEntry[] = [
  ...checkIns.map(
    (checkIn): JournalEntry => ({
      kind: "check-in",
      id: `journal-${checkIn.id}`,
      occurredAt: checkIn.createdAt,
      checkIn,
    }),
  ),
  ...cravings.map(
    (craving): JournalEntry => ({
      kind: "craving",
      id: `journal-${craving.id}`,
      occurredAt: craving.occurredAt,
      craving,
    }),
  ),
].sort((a, b) => b.occurredAt.localeCompare(a.occurredAt));


export const sampleData = {
  currentUser,
  currentPlan,
  currentSettings,
  checkIns,
  cravings,
  milestones,
  journalEntries,
};
