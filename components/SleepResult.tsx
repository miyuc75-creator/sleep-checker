"use client";

interface SleepResultProps {
  displayText: string | null;
  onSave: () => void;
  canSave: boolean;
}

export default function SleepResult({ displayText, onSave, canSave }: SleepResultProps) {
  return (
    <section className="rounded-xl border border-slate-700 bg-slate-800/50 p-6 text-center">
      <h2 className="mb-4 text-sm font-medium text-slate-400">今日の睡眠時間</h2>
      {displayText ? (
        <p className="text-4xl font-bold text-white sm:text-5xl">{displayText}</p>
      ) : (
        <p className="text-lg text-slate-500">就寝・起床時間を入力して計算してください</p>
      )}
      {canSave && (
        <button
          type="button"
          onClick={onSave}
          className="mt-6 min-h-[44px] rounded-lg bg-emerald-600 px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-emerald-500"
        >
          履歴に保存する
        </button>
      )}
    </section>
  );
}
