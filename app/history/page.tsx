'use client';

import { useState } from 'react';
import { HistoryList } from '@/components/history-list';
import type { BMIRecord } from '@/lib/types';

export default function HistoryPage() {
  const [records] = useState<BMIRecord[]>([]);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">계산 기록</h1>
        {records.length > 0 ? (
          <HistoryList records={records} unit="metric" />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">저장된 기록이 없습니다.</p>
            <p className="text-gray-500 text-sm mt-2">BMI를 계산하면 기록이 저장됩니다.</p>
          </div>
        )}
      </div>
    </div>
  );
}
