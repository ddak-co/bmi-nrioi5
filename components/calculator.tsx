'use client';

import { useState } from 'react';
import { calculateBMI, getBMIStatus, formatBMI } from '@/lib/bmi';
import type { BMIRecord } from '@/lib/types';

interface CalculatorProps {
  unit: 'metric' | 'imperial';
  onCalculate: (record: BMIRecord) => void;
}

export function Calculator({ unit, onCalculate }: CalculatorProps) {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [result, setResult] = useState<{ bmi: number; status: string } | null>(null);
  const [toast, setToast] = useState('');

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();

    if (!height || !weight) {
      setToast('키와 몸무게를 입력하세요');
      setTimeout(() => setToast(''), 3000);
      return;
    }

    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (h <= 0 || w <= 0) {
      setToast('0보다 큰 값을 입력하세요');
      setTimeout(() => setToast(''), 3000);
      return;
    }

    const bmi = calculateBMI(h, w, unit);
    const status = getBMIStatus(bmi);

    setResult({ bmi, status });

    const record: BMIRecord = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('ko-KR'),
      time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
      height: h,
      weight: w,
      bmi,
      status,
      unit,
    };

    onCalculate(record);
    setToast('계산 완료!');
    setTimeout(() => setToast(''), 2000);
  };

  const heightUnit = unit === 'metric' ? 'cm' : 'inch';
  const weightUnit = unit === 'metric' ? 'kg' : 'lbs';

  return (
    <div className="space-y-6">
      <form onSubmit={handleCalculate} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            키 ({heightUnit})
          </label>
          <input
            type="number"
            step="0.1"
            min="0"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder={`예: ${unit === 'metric' ? 170 : 67}`}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            몸무게 ({weightUnit})
          </label>
          <input
            type="number"
            step="0.1"
            min="0"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder={`예: ${unit === 'metric' ? 70 : 154}`}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
        >
          계산하기
        </button>
      </form>

      {result && (
        <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
          <div className="text-center">
            <p className="text-gray-700 text-sm mb-2">BMI 지수</p>
            <p className="text-4xl font-bold text-blue-600 mb-3">{formatBMI(result.bmi)}</p>
            <div
              className={`inline-block px-4 py-2 rounded-full text-white font-bold text-lg ${
                result.status === '저체중'
                  ? 'bg-blue-500'
                  : result.status === '정상'
                  ? 'bg-green-500'
                  : result.status === '과체중'
                  ? 'bg-yellow-500'
                  : 'bg-red-500'
              }`}
            >
              {result.status}
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-4 right-4 bg-gray-900 text-white px-4 py-3 rounded-lg shadow-lg animate-fade-in">
          {toast}
        </div>
      )}
    </div>
  );
}
