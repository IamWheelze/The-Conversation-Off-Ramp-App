import { AppSettings, EmergencyScenario } from '../types';
import './Settings.css';

interface Props {
  settings: AppSettings;
  onSettingsChange: (settings: AppSettings) => void;
  onClose: () => void;
}

function Settings({ settings, onSettingsChange, onClose }: Props) {
  const handleScenarioSelect = (scenarioId: string) => {
    onSettingsChange({ ...settings, selectedScenarioId: scenarioId });
  };

  const handleToggleSound = () => {
    onSettingsChange({ ...settings, soundEnabled: !settings.soundEnabled });
  };

  const handleToggleVibration = () => {
    onSettingsChange({ ...settings, vibrationEnabled: !settings.vibrationEnabled });
  };

  return (
    <div className="settings">
      <div className="settings-header">
        <h2>Settings</h2>
        <button className="close-button" onClick={onClose}>
          ✕
        </button>
      </div>

      <div className="settings-section">
        <h3>Emergency Scenarios</h3>
        <p className="section-description">Choose your go-to emergency excuse</p>
        <div className="scenarios-grid">
          {settings.scenarios.map((scenario: EmergencyScenario) => (
            <button
              key={scenario.id}
              className={`scenario-card ${
                scenario.id === settings.selectedScenarioId ? 'selected' : ''
              }`}
              onClick={() => handleScenarioSelect(scenario.id)}
            >
              <div className="scenario-card-icon">{scenario.icon}</div>
              <div className="scenario-card-title">{scenario.title}</div>
              <div className="scenario-card-message">{scenario.message}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="settings-section">
        <h3>Alert Options</h3>
        <div className="toggle-options">
          <label className="toggle-option">
            <input
              type="checkbox"
              checked={settings.soundEnabled}
              onChange={handleToggleSound}
            />
            <span className="toggle-label">
              <span className="toggle-icon">🔊</span>
              <span>Sound Effects</span>
            </span>
          </label>
          <label className="toggle-option">
            <input
              type="checkbox"
              checked={settings.vibrationEnabled}
              onChange={handleToggleVibration}
            />
            <span className="toggle-label">
              <span className="toggle-icon">📳</span>
              <span>Vibration</span>
            </span>
          </label>
        </div>
      </div>

      <button className="done-button" onClick={onClose}>
        Done
      </button>
    </div>
  );
}

export default Settings;
