import type { CalculationResult, SleepInput } from "@/types/sleep";

/**
 * 睡眠時間計算のテストケース:
 * - 23:30 → 07:00 (日付またぎ) = 450分 = 7時間30分
 * - 00:15 → 07:30 (日付またぎ) = 435分 = 7時間15分
 * - 22:00 → 23:00 (同日) = 60分 = 1時間0分
 */

export function validateInputs(input: SleepInput): string | null {
  if (!input.sleepDate) return "睡眠日を入力してください";
  if (!input.bedTime) return "就寝時間を入力してください";
  if (!input.wakeTime) return "起床時間を入力してください";
  return null;
}

export function calculateSleepMinutes(
  sleepDate: string,
  bedTime: string,
  wakeTime: string
): number {
  const bed = new Date(`${sleepDate}T${bedTime}:00`);
  let wake = new Date(`${sleepDate}T${wakeTime}:00`);

  if (wake <= bed) {
    wake.setDate(wake.getDate() + 1);
  }

  return Math.floor((wake.getTime() - bed.getTime()) / 60000);
}

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}時間${mins}分`;
}

export function calculateSleep(input: SleepInput): CalculationResult {
  const durationMinutes = calculateSleepMinutes(
    input.sleepDate,
    input.bedTime,
    input.wakeTime
  );
  return {
    durationMinutes,
    displayText: formatDuration(durationMinutes),
  };
}
