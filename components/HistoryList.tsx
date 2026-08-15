"use client";

import type { SleepRecord } from "@/types/sleep";

interface HistoryListProps {
  records: SleepRecord[];
  onDelete: (id: string) => void;
  onDeleteAll: () => void;
}

function formatDisplayDate(sleepDate: string): string {
  const [, month, day] = sleepDate.split("-");
  return `${Number(month)}/${Number(day)}`;
}

export default function HistoryList({ records, onDelete, onDeleteAll }: HistoryListProps) {
  if (records.length === 0) {
    return (
      <section>
        <h2 className="mb-4 text-center text-lg font-semibold text-slate-200">睡眠履歴</h2>
        <p className="text-center text-slate-500">まだ履歴がありません</p>
      </section>
    );
  }

  return (
    <section>
      <h2 className="mb-4 text-center text-lg font-semibold text-slate-200">睡眠履歴</h2>
      <ul className="space-y-3">
        {records.map((record) => (
          <li
            key={record.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-700/80 bg-slate-800/60 p-4 shadow-md shadow-indigo-950/10 transition-colors hover:border-slate-600"
          >
            <div className="min-w-0 flex-1">
              <p className="font-medium text-slate-200">
                {formatDisplayDate(record.sleepDate)}{" "}
                <span className="text-slate-400">
                  {record.bedTime} → {record.wakeTime}
                </span>
              </p>
              <p className="mt-1 text-lg font-semibold text-blue-300">{record.displayText}</p>
            </div>
            <button
              type="button"
              onClick={() => onDelete(record.id)}
              aria-label={`${formatDisplayDate(record.sleepDate)}の履歴を削除`}
              className="min-h-[44px] shrink-0 rounded-lg border border-red-800/50 px-4 py-2 text-sm text-red-400 transition-colors hover:bg-red-900/30"
            >
              削除
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onDeleteAll}
        className="mt-4 min-h-[44px] w-full rounded-lg border border-slate-600 py-3 text-sm font-medium text-slate-400 transition-colors hover:bg-slate-800 hover:text-red-400"
      >
        全履歴を削除
      </button>
    </section>
  );
}
