import { EmergencyScenario, AppSettings } from '../types';
import { playSound } from './soundPlayer';

export async function triggerEmergency(
  scenario: EmergencyScenario,
  settings: AppSettings
): Promise<void> {
  // Trigger vibration if enabled
  if (settings.vibrationEnabled && 'vibrate' in navigator) {
    // Create a realistic phone vibration pattern
    // Pattern: [vibrate, pause, vibrate, pause, ...]
    const patterns: Record<string, number[]> = {
      phone: [200, 100, 200, 100, 200],
      alarm: [100, 50, 100, 50, 100, 50, 100],
      siren: [150, 80, 150, 80, 150, 80, 150],
      notification: [100, 50, 100]
    };

    navigator.vibrate(patterns[scenario.soundType] || [200]);
  }

  // Play sound if enabled
  if (settings.soundEnabled) {
    await playSound(scenario.soundType);
  }

  // Request notification permission if not already granted
  if ('Notification' in window && Notification.permission === 'default') {
    await Notification.requestPermission();
  }

  // Show browser notification if permission is granted
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(scenario.title, {
      body: scenario.message,
      icon: '/pwa-192x192.png',
      badge: '/pwa-192x192.png',
      vibrate: settings.vibrationEnabled ? [200, 100, 200] : undefined,
      requireInteraction: false,
      silent: !settings.soundEnabled
    });
  }
}
