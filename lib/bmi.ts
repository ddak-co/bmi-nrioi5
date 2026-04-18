export function calculateBMI(
  height: number,
  weight: number,
  unit: 'metric' | 'imperial'
): number {
  if (unit === 'metric') {
    const heightInMeters = height / 100;
    return weight / (heightInMeters * heightInMeters);
  } else {
    return (weight / (height * height)) * 703;
  }
}

export function getBMIStatus(bmi: number): string {
  if (bmi < 18.5) return '저체중';
  if (bmi < 25) return '정상';
  if (bmi < 30) return '과체중';
  return '비만';
}

export function formatBMI(bmi: number): string {
  return bmi.toFixed(1);
}
