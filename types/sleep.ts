export interface SleepRecord {
  id: string;
  sleepDate: string;
  bedTime: string;
  wakeTime: string;
  durationMinutes: number;
  displayText: string;
}

export interface SleepInput {
  sleepDate: string;
  bedTime: string;
  wakeTime: string;
}

export interface CalculationResult {
  durationMinutes: number;
  displayText: string;
}
