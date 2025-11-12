import { useState } from 'react';
import { EmergencyScenario, AppSettings } from '../types';
import { triggerEmergency } from '../utils/emergencyTrigger';
import './EmergencyTrigger.css';

interface Props {
  scenario: EmergencyScenario;
  settings: AppSettings;
  onOpenSettings: () => void;
}

function EmergencyTrigger({ scenario, settings, onOpenSettings }: Props) {
  const [isTriggered, setIsTriggered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleTrigger = async () => {
    if (isAnimating) return;

    setIsAnimating(true);
    setIsTriggered(true);

    await triggerEmergency(scenario, settings);

    // Keep the notification visible for a moment
    setTimeout(() => {
      setIsAnimating(false);
    }, 500);

    // Reset after showing the notification
    setTimeout(() => {
      setIsTriggered(false);
    }, 5000);
  };

  return (
    <div className="emergency-trigger">
      {!isTriggered ? (
        <>
          <div className="current-scenario">
            <div className="scenario-icon">{scenario.icon}</div>
            <h2>{scenario.title}</h2>
            <p className="scenario-preview">{scenario.message}</p>
          </div>

          <button
            className={`trigger-button ${isAnimating ? 'animating' : ''}`}
            onClick={handleTrigger}
            disabled={isAnimating}
          >
            <span className="button-icon">🆘</span>
            <span className="button-text">ACTIVATE EMERGENCY</span>
          </button>

          <button className="settings-button" onClick={onOpenSettings}>
            ⚙️ Change Scenario
          </button>
        </>
      ) : (
        <div className="notification-display">
          <div className="phone-notification">
            <div className="notification-header">
              <span className="notification-time">
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <div className="notification-content">
              <div className="notification-icon">{scenario.icon}</div>
              <div className="notification-body">
                <div className="notification-title">{scenario.title}</div>
                <div className="notification-message">{scenario.message}</div>
              </div>
            </div>
          </div>
          <p className="dismiss-hint">Tap anywhere to dismiss</p>
        </div>
      )}
    </div>
  );
}

export default EmergencyTrigger;
