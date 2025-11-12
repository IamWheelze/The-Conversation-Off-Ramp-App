import { EmergencyScenario } from './types';

export const defaultScenarios: EmergencyScenario[] = [
  {
    id: '1',
    title: 'Family Emergency',
    message: 'Mom calling - urgent',
    soundType: 'phone',
    icon: '👨‍👩‍👧‍👦'
  },
  {
    id: '2',
    title: 'Work Crisis',
    message: 'Boss: Server down - need you NOW',
    soundType: 'alarm',
    icon: '💼'
  },
  {
    id: '3',
    title: 'Pet Emergency',
    message: 'Pet sitter: Dog got out!',
    soundType: 'notification',
    icon: '🐕'
  },
  {
    id: '4',
    title: 'Home Security',
    message: 'Ring Alert: Motion detected at front door',
    soundType: 'siren',
    icon: '🏠'
  },
  {
    id: '5',
    title: 'Doctor Appointment',
    message: 'Reminder: Doctor appointment in 15 min',
    soundType: 'notification',
    icon: '🏥'
  },
  {
    id: '6',
    title: 'Car Trouble',
    message: 'AAA: Tow truck arriving in 5 minutes',
    soundType: 'phone',
    icon: '🚗'
  },
  {
    id: '7',
    title: 'Package Delivery',
    message: 'UPS: Signature required - driver waiting',
    soundType: 'notification',
    icon: '📦'
  },
  {
    id: '8',
    title: 'Urgent Meeting',
    message: 'Calendar: Video call starting now',
    soundType: 'alarm',
    icon: '📅'
  }
];
