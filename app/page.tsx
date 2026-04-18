'use client';

import { useState } from 'react';
import { Calculator } from '@/components/calculator';
import { HistoryList } from '@/components/history-list';
import { UnitToggle } from '@/components/unit-toggle';
import type { BMIRecord } from '@/lib/types';

export default function Home() {
  const [records, setRecords] = useState<BMIRecord[]>([]);
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');

  const addRecord = (record: BMIRecord) => {
    setRecords([record, ...records]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">BMI 계산기</h1>
          <p className="text-gray-600">당신의 건강 상태를 체크하세요</p>
        </div>

        {/* Unit Toggle */}
        <div className="flex justify-center">
          <UnitToggle unit={unit} onChange={setUnit} />
        </div>

        {/* Calculator Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">BMI 계산</h2>
          <Calculator unit={unit} onCalculate={addRecord} />
        </div>

        {/* History Section */}
        {records.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">계산 기록</h2>
            <HistoryList records={records} unit={unit} />
          </div>
        )}
      </div>
    </div>
  );
}
