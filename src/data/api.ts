import type { JournalEntry } from "@/types";

import { journalEntries } from "./sampleData";

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));


export async function fetchJournalEntries(
  options: { fail?: boolean } = {},
): Promise<JournalEntry[]> {
  await wait(800);

  if (options.fail) {
    throw new Error("Could not load journal entries");
  }

  return journalEntries;
}


export function getJournalEntry(id: string) {
  return journalEntries.find((entry) => entry.id === id);
}
