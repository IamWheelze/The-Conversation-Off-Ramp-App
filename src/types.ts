export interface EmergencyScenario {
  id: string;
  title: string;
  message: string;
  soundType: 'phone' | 'alarm' | 'siren' | 'notification';
  icon: string;
}

export interface AppSettings {
  scenarios: EmergencyScenario[];
  vibrationEnabled: boolean;
  soundEnabled: boolean;
  selectedScenarioId: string;
}
