'use client';

interface UnitToggleProps {
  unit: 'metric' | 'imperial';
  onChange: (unit: 'metric' | 'imperial') => void;
}

export function UnitToggle({ unit, onChange }: UnitToggleProps) {
  return (
    <div className="inline-flex rounded-lg border border-gray-300 bg-white">
      <button
        onClick={() => onChange('metric')}
        className={`px-4 py-2 font-medium transition ${
          unit === 'metric'
            ? 'bg-blue-600 text-white'
            : 'bg-white text-gray-700 hover:bg-gray-50'
        }`}
      >
        cm / kg
      </button>
      <button
        onClick={() => onChange('imperial')}
        className={`px-4 py-2 font-medium transition ${
          unit === 'imperial'
            ? 'bg-blue-600 text-white'
            : 'bg-white text-gray-700 hover:bg-gray-50'
        }`}
      >
        inch / lbs
      </button>
    </div>
  );
}
