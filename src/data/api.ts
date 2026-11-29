import type { JournalEntry } from "@/types";

import { journalEntries } from "./sampleData";

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Temporary async data source for the Journal screen.
 *
 * The shape matches what a Supabase query will return in Week 13. Pass
 * `{ fail: true }` to exercise the error state while developing.
 */
export async function fetchJournalEntries(
  options: { fail?: boolean } = {},
): Promise<JournalEntry[]> {
  await wait(800);

  if (options.fail) {
    throw new Error("Could not load journal entries");
  }

  return journalEntries;
}

/** Look up one entry for the dynamic details route. */
export function getJournalEntry(id: string) {
  return journalEntries.find((entry) => entry.id === id);
}
