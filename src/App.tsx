import { useState, useEffect } from 'react';
import { AppSettings } from './types';
import { defaultScenarios } from './defaultScenarios';
import EmergencyTrigger from './components/EmergencyTrigger';
import Settings from './components/Settings';
import './App.css';

const STORAGE_KEY = 'offRampSettings';

function App() {
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return {
          scenarios: defaultScenarios,
          vibrationEnabled: true,
          soundEnabled: true,
          selectedScenarioId: defaultScenarios[0].id
        };
      }
    }
    return {
      scenarios: defaultScenarios,
      vibrationEnabled: true,
      soundEnabled: true,
      selectedScenarioId: defaultScenarios[0].id
    };
  });

  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  const selectedScenario = settings.scenarios.find(
    s => s.id === settings.selectedScenarioId
  ) || settings.scenarios[0];

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚨 Conversation Off-Ramp</h1>
        <p className="tagline">Your emergency exit from unwanted conversations</p>
      </header>

      <main className="app-main">
        {showSettings ? (
          <Settings
            settings={settings}
            onSettingsChange={setSettings}
            onClose={() => setShowSettings(false)}
          />
        ) : (
          <EmergencyTrigger
            scenario={selectedScenario}
            settings={settings}
            onOpenSettings={() => setShowSettings(true)}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Tap the button for an instant, believable escape!</p>
      </footer>
    </div>
  );
}

export default App;
