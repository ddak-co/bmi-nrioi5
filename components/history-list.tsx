'use client';

import { Trash2 } from 'lucide-react';
import type { BMIRecord } from '@/lib/types';

interface HistoryListProps {
  records: BMIRecord[];
  unit: 'metric' | 'imperial';
}

export function HistoryList({ records }: HistoryListProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case '저체중':
        return 'bg-blue-100 text-blue-800';
      case '정상':
        return 'bg-green-100 text-green-800';
      case '과체중':
        return 'bg-yellow-100 text-yellow-800';
      case '비만':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const heightUnit = records[0]?.unit === 'metric' ? 'cm' : 'inch';
  const weightUnit = records[0]?.unit === 'metric' ? 'kg' : 'lbs';

  return (
    <div className="space-y-3">
      {records.map((record) => (
        <div
          key={record.id}
          className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition"
        >
          <div className="flex-1">
            <div className="flex gap-4 text-sm">
              <span className="text-gray-600">{record.date}</span>
              <span className="text-gray-600">{record.time}</span>
            </div>
            <div className="mt-2 flex gap-4 text-sm">
              <span className="text-gray-700">
                키: <span className="font-medium">{record.height}</span> {heightUnit}
              </span>
              <span className="text-gray-700">
                몸무게: <span className="font-medium">{record.weight}</span> {weightUnit}
              </span>
            </div>
          </div>
          <div className="text-right ml-4">
            <p className="text-lg font-bold text-blue-600 mb-1">{record.bmi.toFixed(1)}</p>
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(record.status)}`}>
              {record.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
