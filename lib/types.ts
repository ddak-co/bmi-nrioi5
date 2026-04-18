export interface BMIRecord {
  id: string;
  date: string;
  time: string;
  height: number;
  weight: number;
  bmi: number;
  status: string;
  unit: 'metric' | 'imperial';
}

export interface UserSettings {
  unitSystem: 'metric' | 'imperial';
  autoSave: boolean;
  notificationsEnabled: boolean;
}
