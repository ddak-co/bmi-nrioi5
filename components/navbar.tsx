'use client';

import Link from 'next/link';
import { Calculator } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Calculator className="w-6 h-6 text-blue-600" />
          <span>BMI 계산기</span>
        </Link>
        <div className="flex gap-6 text-sm font-medium">
          <Link href="/" className="text-gray-700 hover:text-blue-600">
            계산
          </Link>
          <Link href="/history" className="text-gray-700 hover:text-blue-600">
            기록
          </Link>
          <Link href="/settings" className="text-gray-700 hover:text-blue-600">
            설정
          </Link>
        </div>
      </div>
    </nav>
  );
}
