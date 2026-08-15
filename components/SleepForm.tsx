"use client";

interface SleepFormProps {
  sleepDate: string;
  bedTime: string;
  wakeTime: string;
  onSleepDateChange: (value: string) => void;
  onBedTimeChange: (value: string) => void;
  onWakeTimeChange: (value: string) => void;
  onCalculate: () => void;
  onReset: () => void;
}

export default function SleepForm({
  sleepDate,
  bedTime,
  wakeTime,
  onSleepDateChange,
  onBedTimeChange,
  onWakeTimeChange,
  onCalculate,
  onReset,
}: SleepFormProps) {
  return (
    <section className="space-y-5">
      <div>
        <label htmlFor="sleepDate" className="mb-2 block text-sm font-medium text-slate-300">
          睡眠日
        </label>
        <input
          id="sleepDate"
          type="date"
          value={sleepDate}
          onChange={(e) => onSleepDateChange(e.target.value)}
          className="w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-3 text-lg text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/30"
        />
      </div>

      <div>
        <label htmlFor="bedTime" className="mb-2 block text-sm font-medium text-slate-300">
          就寝時間
        </label>
        <input
          id="bedTime"
          type="time"
          value={bedTime}
          onChange={(e) => onBedTimeChange(e.target.value)}
          className="w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-3 text-lg text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/30"
        />
      </div>

      <div>
        <label htmlFor="wakeTime" className="mb-2 block text-sm font-medium text-slate-300">
          起床時間
        </label>
        <input
          id="wakeTime"
          type="time"
          value={wakeTime}
          onChange={(e) => onWakeTimeChange(e.target.value)}
          className="w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-3 text-lg text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/30"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onCalculate}
          className="min-h-[44px] flex-1 rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-blue-500"
        >
          睡眠時間を計算する
        </button>
        <button
          type="button"
          onClick={onReset}
          className="min-h-[44px] rounded-lg border border-slate-600 px-6 py-3 text-base font-medium text-slate-300 transition-colors hover:bg-slate-800"
        >
          入力をリセット
        </button>
      </div>
    </section>
  );
}
