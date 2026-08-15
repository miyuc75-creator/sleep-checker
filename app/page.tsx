"use client";

import { useEffect, useState } from "react";
import SleepForm from "@/components/SleepForm";
import SleepResult from "@/components/SleepResult";
import HistoryList from "@/components/HistoryList";
import { calculateSleep, validateInputs } from "@/lib/sleep";
import {
  deleteAllRecords,
  deleteRecord,
  loadRecords,
  saveRecord,
  sortRecordsByDate,
} from "@/lib/storage";
import type { CalculationResult, SleepRecord } from "@/types/sleep";

function getTodayDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function Home() {
  const [sleepDate, setSleepDate] = useState(getTodayDate());
  const [bedTime, setBedTime] = useState("");
  const [wakeTime, setWakeTime] = useState("");
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [records, setRecords] = useState<SleepRecord[]>([]);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  useEffect(() => {
    setRecords(sortRecordsByDate(loadRecords()));
  }, []);

  const handleCalculate = () => {
    setSaveMessage(null);
    const validationError = validateInputs({ sleepDate, bedTime, wakeTime });
    if (validationError) {
      setError(validationError);
      setResult(null);
      return;
    }
    setError(null);
    setResult(calculateSleep({ sleepDate, bedTime, wakeTime }));
  };

  const handleReset = () => {
    setSleepDate(getTodayDate());
    setBedTime("");
    setWakeTime("");
    setResult(null);
    setError(null);
    setSaveMessage(null);
  };

  const handleSave = () => {
    if (!result) return;

    const record: SleepRecord = {
      id: crypto.randomUUID(),
      sleepDate,
      bedTime,
      wakeTime,
      durationMinutes: result.durationMinutes,
      displayText: result.displayText,
    };

    saveRecord(record);
    setRecords(sortRecordsByDate(loadRecords()));
    setSaveMessage("履歴に保存しました");
  };

  const handleDelete = (id: string) => {
    deleteRecord(id);
    setRecords(sortRecordsByDate(loadRecords()));
  };

  const handleDeleteAll = () => {
    if (!confirm("すべての睡眠履歴を削除しますか？")) return;
    deleteAllRecords();
    setRecords([]);
  };

  return (
    <div className="min-h-full bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950 px-4 py-8 text-white">
      <main className="mx-auto w-full max-w-lg space-y-8">
        <header className="text-center">
          <div className="mb-2 text-3xl" aria-hidden="true">
            🌙 ✨
          </div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            睡眠時間チェッカー
          </h1>
          <p className="mt-2 text-slate-400">何時間眠ったか記録してみましょう</p>
        </header>

        <SleepForm
          sleepDate={sleepDate}
          bedTime={bedTime}
          wakeTime={wakeTime}
          onSleepDateChange={setSleepDate}
          onBedTimeChange={setBedTime}
          onWakeTimeChange={setWakeTime}
          onCalculate={handleCalculate}
          onReset={handleReset}
        />

        {error && (
          <p className="rounded-lg border border-red-800/50 bg-red-900/20 px-4 py-3 text-sm text-red-300">
            {error}
          </p>
        )}

        <hr className="border-slate-700/80" />

        <SleepResult
          displayText={result?.displayText ?? null}
          onSave={handleSave}
          canSave={result !== null}
        />

        {saveMessage && (
          <p className="text-center text-sm text-emerald-400">{saveMessage}</p>
        )}

        <hr className="border-slate-700/80" />

        <HistoryList
          records={records}
          onDelete={handleDelete}
          onDeleteAll={handleDeleteAll}
        />
      </main>
    </div>
  );
}
