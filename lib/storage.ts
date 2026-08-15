import type { SleepRecord } from "@/types/sleep";

const STORAGE_KEY = "sleep-checker-history";

export function loadRecords(): SleepRecord[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SleepRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveRecords(records: SleepRecord[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export function saveRecord(record: SleepRecord): void {
  const records = loadRecords();
  records.unshift(record);
  saveRecords(records);
}

export function deleteRecord(id: string): void {
  const records = loadRecords().filter((r) => r.id !== id);
  saveRecords(records);
}

export function deleteAllRecords(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function sortRecordsByDate(records: SleepRecord[]): SleepRecord[] {
  return [...records].sort((a, b) => {
    const dateCompare = b.sleepDate.localeCompare(a.sleepDate);
    if (dateCompare !== 0) return dateCompare;
    return b.bedTime.localeCompare(a.bedTime);
  });
}
