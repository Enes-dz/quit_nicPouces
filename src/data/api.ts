import type { CheckIn, JournalEntry } from "@/types";

import { journalEntries } from "./sampleData";

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * In-memory store for the lab. Replaced by Supabase in Week 13.
 */
let entries: JournalEntry[] = [...journalEntries];

export async function fetchJournalEntries(
  options: { fail?: boolean } = {},
): Promise<JournalEntry[]> {
  await wait(800);

  if (options.fail) {
    throw new Error("Could not load journal entries");
  }

  return [...entries];
}

export function getJournalEntry(id: string) {
  return entries.find((entry) => entry.id === id);
}

export async function saveJournalEntry(
  input: Omit<CheckIn, "id">,
): Promise<JournalEntry> {
  await wait(600);

  const id = `checkin-${Date.now()}`;
  const checkIn: CheckIn = { ...input, id };
  const entry: JournalEntry = {
    kind: "check-in",
    id: `journal-${id}`,
    occurredAt: checkIn.createdAt,
    checkIn,
  };

  entries = [entry, ...entries];
  return entry;
}

export async function updateJournalEntry(
  entryId: string,
  input: Omit<CheckIn, "id">,
): Promise<JournalEntry | undefined> {
  const current = entries.find((entry) => entry.id === entryId);

  if (!current || current.kind !== "check-in") {
    return undefined;
  }

  await wait(600);

  const checkIn: CheckIn = {
    ...current.checkIn,
    ...input,
    id: current.checkIn.id,
  };
  const updated: JournalEntry = {
    kind: "check-in",
    id: current.id,
    occurredAt: checkIn.createdAt,
    checkIn,
  };

  entries = entries.map((entry) =>
    entry.id === entryId ? updated : entry,
  );

  return updated;
}
