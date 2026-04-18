'use client';

import { useState } from 'react';
import { UnitToggle } from '@/components/unit-toggle';
import type { UserSettings } from '@/lib/types';

export default function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings>({
    unitSystem: 'metric',
    autoSave: true,
    notificationsEnabled: true,
  });

  const handleUnitChange = (unit: 'metric' | 'imperial') => {
    setSettings({ ...settings, unitSystem: unit });
  };

  const handleAutoSaveToggle = () => {
    setSettings({ ...settings, autoSave: !settings.autoSave });
  };

  const handleNotificationToggle = () => {
    setSettings({ ...settings, notificationsEnabled: !settings.notificationsEnabled });
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">설정</h1>

        {/* Unit System */}
        <div className="border-b pb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">단위 설정</h2>
          <div className="flex items-center gap-4">
            <span className="text-gray-700">측정 단위:</span>
            <UnitToggle unit={settings.unitSystem} onChange={handleUnitChange} />
          </div>
        </div>

        {/* Auto Save */}
        <div className="border-b pb-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-gray-800">자동 저장</h3>
              <p className="text-sm text-gray-600 mt-1">계산 결과 자동 저장</p>
            </div>
            <button
              onClick={handleAutoSaveToggle}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition ${
                settings.autoSave ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition ${
                  settings.autoSave ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-gray-800">알림 활성화</h3>
              <p className="text-sm text-gray-600 mt-1">중요한 알림 받기</p>
            </div>
            <button
              onClick={handleNotificationToggle}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition ${
                settings.notificationsEnabled ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition ${
                  settings.notificationsEnabled ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
